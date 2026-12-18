const CHAVE_SESSAO = 'todolist:sessao'

function lerUsuarioIdPersistido() {
  return localStorage.getItem(CHAVE_SESSAO)
}

function persistirUsuarioId(usuarioId) {
  if (usuarioId) {
    localStorage.setItem(CHAVE_SESSAO, usuarioId)
  } else {
    localStorage.removeItem(CHAVE_SESSAO)
  }
}

export { lerUsuarioIdPersistido, persistirUsuarioId }

const CHAVE_TOKEN = 'todolist:token'
function lerToken() {
  return localStorage.getItem(CHAVE_TOKEN)
}
function persistirToken(token) {
  if (token) {
    localStorage.setItem(CHAVE_TOKEN, token)
  } else {
    localStorage.removeItem(CHAVE_TOKEN)
  }
}
export { lerToken, persistirToken }