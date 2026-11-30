// Página de download da FORGECX (antes PICXEL Studio; nome novo em 30/11/2026): lê a última release pública de cada
// app (repositórios FORGECX/<app>, só com os instaladores; o código continua privado em cxildiner). Sem release = "Em
// breve"; LockCX e LECX = "Em desenvolvimento" (nem procura). A API do GitHub sem login aceita 60 pedidos por hora por
// IP: guarda a resposta por 10 min no navegador.
const ORG = 'FORGECX'
const { APPS, icone } = window.PX_ICONES
const LINHAS = { criar: ['hubcx', 'aefx', 'photocx', 'kprox'], pc: ['boostcx', 'lockcx'], casa: ['cxcam', 'lecx'] }
const INFO = {
  hubcx:   { desc: 'A casa dos apps: instala e atualiza os outros. Cronograma, mídias, marcas e copy.', asset: /^HUBCX-Instalador-[\d.]+\.exe$/i },
  aefx:    { desc: 'Editor de vídeo: cortes, legendas, motions, rastreio de rosto e efeitos.', asset: /^AEFX-Setup-[\d.]+\.exe$/i },
  photocx: { desc: 'Posts, carrosséis, thumbnails e apresentações em camadas editáveis.', asset: /^PHOTOCX-Setup-[\d.]+\.exe$/i },
  kprox:   { desc: 'Painel das redes: números, comparativos e apresentações prontas.', asset: /^KPROX-Instalador-[\d.]+\.exe$/i },
  boostcx: { nome: 'BoostCX', img: 'identidade/boostcx.png', cor: '#7f9cff', desc: 'Deixa o Windows mais leve e rápido, com um visual de cartão de memória.', asset: /\.(exe|msi)$/i },
  lockcx:  { nome: 'LockCX', falta: 'LX', desc: 'Suas senhas guardadas com segurança, no formato aberto do KeePass.', dev: true },
  cxcam:   { nome: 'CXCAM', img: 'identidade/cxcam.png', cor: '#3ccbe6', plat: 'Android + Windows', desc: 'O celular vira a webcam do PC, com imagem melhor que a câmera do notebook.', asset: /\.(exe|msi)$/i },
  lecx:    { nome: 'LECX', falta: 'LE', plat: 'Android', desc: 'Controle das luzes de LED e das TVs da casa pelo celular.', dev: true }
}
const $ = s => document.querySelector(s)
const mb = b => Math.round(b / 1048576) + ' MB'
const data = s => new Date(s).toLocaleDateString('pt-BR')
const nome = id => APPS[id]?.nome || INFO[id].nome
const cor = id => APPS[id]?.g[1] || INFO[id].cor || '#888'
// o logo de cada app: os criativos pelo icones.js, BoostCX e CXCAM pelo logo deles, LockCX e LECX ainda sem logo
const logo = id => APPS[id] ? icone(id) : INFO[id].img ? `<img src="${INFO[id].img}" alt="${nome(id)}">` : `<span class="sem-logo">${INFO[id].falta}</span>`

async function ultima(id) {
  if (INFO[id].dev) return null
  const chave = 'fx-rel-' + id
  try {
    const c = JSON.parse(sessionStorage.getItem(chave) || 'null')
    if (c && Date.now() - c.t < 600e3) return c.r
  } catch {}
  let r = null
  try {
    const resp = await fetch(`https://api.github.com/repos/${ORG}/${id}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
    if (resp.ok) {
      const j = await resp.json()
      const a = (j.assets || []).find(x => INFO[id].asset.test(x.name))
      if (a) r = { versao: j.tag_name.replace(/^v/, ''), url: a.browser_download_url, tamanho: a.size, data: j.published_at, notas: (j.body || '').trim() }
    }
  } catch {}
  try { sessionStorage.setItem(chave, JSON.stringify({ t: Date.now(), r })) } catch {}
  return r
}

document.querySelectorAll('[data-ic]').forEach(s => s.innerHTML = icone(s.dataset.ic))
for (const [linha, ids] of Object.entries(LINHAS)) {
  $('#linha-' + linha).innerHTML = ids.map(id => `
    <div class="ct" id="ct-${id}" style="--cor:${cor(id)}">
      <span class="est ${INFO[id].dev ? 'dev' : 'breve'}">${INFO[id].dev ? 'Em desenvolvimento' : 'Em breve'}</span>
      ${logo(id)}<b>${nome(id)}</b><p>${INFO[id].desc}</p>
      <small>${INFO[id].plat || 'Windows 10 e 11'}<span class="v"></span></small>
      <a class="botao off" href="#">${INFO[id].dev ? 'Em desenvolvimento' : 'Em breve'}</a>
    </div>`).join('')
}

const todos = Object.values(LINHAS).flat()
Promise.all(todos.map(async id => [id, await ultima(id)])).then(lista => {
  const novidades = []
  for (const [id, r] of lista) {
    if (!r) continue
    const ct = $('#ct-' + id), bt = ct.querySelector('.botao'), est = ct.querySelector('.est')
    ct.querySelector('.v').textContent = ` · versão ${r.versao} · ${mb(r.tamanho)}`
    est.textContent = 'Disponível'; est.className = 'est ok'
    bt.href = r.url; bt.textContent = 'Baixar'; bt.classList.remove('off')
    if (id === 'hubcx') { $('#baixar-hub').href = r.url; $('#hub-info').textContent = `Versão ${r.versao} · ${mb(r.tamanho)} · instala e atualiza os outros apps para você.` }
    novidades.push({ id, ...r })
  }
  if (!lista.find(([id, r]) => id === 'hubcx' && r)) { $('#baixar-hub').textContent = 'Em breve'; $('#baixar-hub').classList.add('off') }
  novidades.sort((a, b) => b.data.localeCompare(a.data))
  $('#lista-novidades').innerHTML = novidades.length
    ? novidades.map(n => `<div class="nv">${logo(n.id)}<div><b>${nome(n.id)} ${n.versao}<small>${data(n.data)}</small></b><div></div></div></div>`).join('')
    : '<p class="fraco">As primeiras versões saem em breve.</p>'
  // notas como texto (nunca HTML vindo de fora)
  document.querySelectorAll('.nv div div').forEach((el, i) => { el.textContent = novidades[i].notas.split('\n').slice(0, 4).join('\n') || 'Melhorias e correções.' })
})
