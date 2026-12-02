/** Ícones decorativos com traço e dimensões consistentes. */
const paths: Record<string, string> = {
 '/': 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 '/usuarios': 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 4a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 '/clientes': 'M20 21v-2a7 7 0 0 0-14 0v2M17 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 '/produtos': 'm12 3 9 5v8l-9 5-9-5V8Zm0 10v8M3 8l9 5 9-5M7 6l9 5',
 '/estoque': 'M3 21V8l9-5 9 5v13M7 21V11h10v10M7 15h10M7 19h10',
 '/estoque/entradas': 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 '/estoque/ajustes': 'M4 7h16M4 17h16M8 4v6M16 14v6',
 '/pedidos': 'M7 3h10v4H7ZM7 5H4v16h16V5h-3M8 12h8M8 16h5',
 '/entregas': 'M1 5h13v12H1ZM14 9h4l4 4v4h-8M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 '/relatorios': 'M4 3v18h17M8 16v-4M13 16V8M18 16V5',
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d={paths[name] ?? paths['/produtos']} /></svg>
}
