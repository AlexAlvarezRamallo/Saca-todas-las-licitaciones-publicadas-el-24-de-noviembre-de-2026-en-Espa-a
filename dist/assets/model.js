export function validDate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s + 'T00:00:00Z')) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s; }
export function safeUrl(s) { const u = new URL(s); if (u.protocol !== 'https:' || u.username || u.password)
    throw Error('URL HTTPS requerida'); return u.href; }
export function amount(n) { return typeof n === 'number' && Number.isFinite(n) && n >= 0 && Number.isSafeInteger(Math.round(n * 100)) && Math.abs(n * 100 - Math.round(n * 100)) < 1e-5; }
export function classify(c, target = '2026-11-24') {
    if (c.publicationReview === 'no-inicial-confirmado')
        return 'excluido';
    if (c.initialDate !== null && c.initialDate !== target)
        return 'excluido';
    if (c.budgetNet !== null && c.budgetNet >= 70000)
        return 'excluido';
    if (c.scope === 'no')
        return 'excluido';
    if (!c.initialDate || c.budgetNet === null || c.scope === 'pendiente' || !c.publications.some(p => p.kind === 'licitacion' && p.date === target) || !c.officialUrl)
        return 'pendiente';
    return 'incluido';
}
export function lotScopeReview(c) { return c.budgetNet !== null && c.budgetNet >= 70000 && c.lots.some(l => l.relevant && l.budgetNet !== null && l.budgetNet < 70000); }
export function deduplicate(rows) {
    const result = [];
    const normalize = (s) => s.normalize('NFKC').trim().toLowerCase();
    for (const c of rows) {
        const old = result.find(r => normalize(r.expediente) === normalize(c.expediente) && ((r.authorityId && c.authorityId) ? r.authorityId === c.authorityId : normalize(r.authority) === normalize(c.authority)));
        if (!old) {
            result.push(structuredClone(c));
            continue;
        }
        old.authorityId ??= c.authorityId;
        if (old.budgetNet !== null && c.budgetNet !== null && old.budgetNet !== c.budgetNet) {
            old.budgetNet = null;
            old.status = 'pendiente';
            old.pending.push('Presupuestos discrepantes entre plataformas');
        }
        old.publications = [...new Map([...old.publications, ...c.publications].map(p => [p.url + '|' + p.kind + '|' + p.original, p])).values()];
        old.evidence.push(...c.evidence);
    }
    return result;
}
export function priceScore(bid, budget, bestDiscount) { if (!amount(bid) || !amount(budget) || budget <= 0 || bid > budget || bestDiscount <= 0 || bestDiscount > 100)
    throw Error('Fórmula no definida o parámetros inválidos'); const discount = (budget - bid) / budget * 100; if (discount > bestDiscount + 1e-8)
    throw Error('Baja mayor que BMax'); return 50 * discount / bestDiscount; }
export function csvCell(value) { if (typeof value === 'number') {
    if (!amount(value))
        throw Error('Importe inválido');
    return String(value);
} let s = value ?? ''; if (/^[\s\u0000-\u0020]*[=+@-]/.test(s))
    s = "'" + s; return '"' + s.replaceAll('"', '""') + '"'; }
// Operación matemática común a Reus e ICUB; no resuelve ambigüedades de aplicación del pliego.
export function proportionalPriceScore(bid, maximum, best, points) {
    if (!amount(bid) || !amount(maximum) || !amount(best) || best >= maximum || bid < best || bid > maximum || !Number.isFinite(points) || points < 0 || points > 100)
        throw Error('Fórmula no definida o parámetros inválidos');
    return points * (maximum - bid) / (maximum - best);
}
export function counts(rows) { return { incluido: rows.filter(c => c.status === 'incluido').length, excluido: rows.filter(c => c.status === 'excluido').length, pendiente: rows.filter(c => c.status === 'pendiente').length }; }
export function validate(data) {
    if (!validDate(data.targetDate) || !validDate(data.checkedAt.slice(0, 10)) || !['incompleta', 'completa'].includes(data.coverage) || !Array.isArray(data.candidates) || !Array.isArray(data.sources) || !Array.isArray(data.searches))
        throw Error('Esquema de conjunto inválido');
    const ids = new Set();
    for (const c of data.candidates) {
        if (!c.id || ids.has(c.id) || !c.expediente || !c.authority || !c.title || !['incluido', 'excluido', 'pendiente'].includes(c.status) || !['si', 'no', 'pendiente'].includes(c.scope))
            throw Error('Identidad/estado inválido');
        ids.add(c.id);
        if (c.publicationReview !== undefined && (c.publicationReview !== 'no-inicial-confirmado' || !c.evidence.some(e => e.field === 'noticeEligibility' && e.state === 'verificado')))
            throw Error('Revisión de publicación sin evidencia');
        for (const key of ['budgetNet', 'budgetGross', 'estimatedValue'])
            if (c[key] !== null && !amount(c[key]))
                throw Error('Importe inválido');
        if (c.initialDate !== null && !validDate(c.initialDate))
            throw Error('Fecha inválida');
        if (c.officialUrl)
            safeUrl(c.officialUrl);
        if (c.discoveryUrl)
            safeUrl(c.discoveryUrl);
        if (c.deadline.url)
            safeUrl(c.deadline.url);
        for (const p of c.publications) {
            safeUrl(p.url);
            if (p.date !== null && !validDate(p.date))
                throw Error('Fecha de anuncio inválida');
        }
        for (const d of c.documents)
            if (d.url)
                safeUrl(d.url);
        for (const e of c.evidence) {
            safeUrl(e.url);
            if (!e.field || !e.document || !e.locator || !['verificado', 'pendiente', 'ausente', 'inaccesible'].includes(e.state))
                throw Error('Evidencia inválida');
        }
        for (const l of c.lots)
            if (l.budgetNet !== null && !amount(l.budgetNet))
                throw Error('Lote inválido');
        for (const k of c.criteria)
            if (!Number.isFinite(k.points) || k.points < 0 || k.points > 100 || !k.calculation || !k.evidence)
                throw Error('Criterio inválido');
        if (c.status !== classify(c, data.targetDate))
            throw Error('Clasificación inconsistente: ' + c.id);
        if (c.status === 'incluido' && (!c.evidence.some(e => e.field === 'scope' && e.state === 'verificado') || !c.evidence.some(e => e.field === 'budgetNet' && e.state === 'verificado') || !c.evidence.some(e => e.field === 'initialDate' && e.state === 'verificado')))
            throw Error('Inclusión sin evidencia');
    }
    for (const s of data.sources)
        safeUrl(s.url);
    for (const s of data.searches) {
        if (!validDate(s.date) || s.candidateIds.some(id => !ids.has(id)))
            throw Error('Registro de búsqueda inválido');
    }
    if (data.coverage === 'completa' && (data.sources.some(s => s.status !== 'completa') || data.searches.some(s => !s.paginationComplete)))
        throw Error('Cobertura no acreditada');
}
