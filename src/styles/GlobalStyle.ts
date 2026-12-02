import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
  }

  html { color-scheme: dark; scrollbar-color: #505054 #111112; }

  body {
    margin: 0;
    font-family: ${({ theme }) => theme.font.family};
    font-size: ${({ theme }) => theme.font.texto.size};
    color: ${({ theme }) => theme.colors.texto};
    background: ${({ theme }) => theme.colors.fundo};
    -webkit-font-smoothing: antialiased;
  }

  ::selection { background: #733916; color: #FFFFFF; }
  input, select, textarea { color: ${({ theme }) => theme.colors.texto}; background-color: ${({ theme }) => theme.colors.superficie}; }
  button, a, input, select, textarea { transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease; }
  input:focus, select:focus, textarea:focus { border-color: ${({ theme }) => theme.colors.destaque}; }
  h1 { letter-spacing: -0.035em; }
  .Toastify__toast { background: ${({ theme }) => theme.colors.superficie}; color: ${({ theme }) => theme.colors.texto}; border: 1px solid ${({ theme }) => theme.colors.borda}; border-radius: 12px; }
  .Toastify__close-button { color: ${({ theme }) => theme.colors.texto}; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }

  a {
    color: ${({ theme }) => theme.colors.destaque};
  }

  a:hover {
    color: ${({ theme }) => theme.colors.destaqueHover};
  }

  h1, h2, h3, p {
    margin: 0;
  }

  button, input, select, textarea {
    font: inherit;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.destaque};
    outline-offset: 2px;
  }
`
