# Pedro Pacheco — Developer Portfolio (PT / EN)

Portfólio pessoal em **Next.js 15, React 19, TypeScript e GSAP**, baseado na versão personalizada enviada pelo autor. Inclui estudos de caso, 10 capturas públicas do CodeViso, terminal interativo, alternância de idioma e currículo em PDF.

## Executar localmente

É necessário ter Node.js instalado (idealmente Node 22).

```bash
npm install
npm run dev
```

Aceder a http://localhost:3000

Antes de publicar:

```bash
npm run typecheck
npm run build
```

## Alternância de idioma

No canto superior direito existe um seletor **PT / EN**, visível também em telemóvel. Permite mudar o idioma da homepage, dos estudos de caso de todos os projetos, da galeria, do terminal e das ilustrações conceptuais. O idioma é guardado em `localStorage` (`pedro-portfolio-language`) e mantém-se na navegação entre páginas. O atributo `lang` do HTML também é atualizado. Por defeito o website abre em português.

Os textos estão organizados nestes ficheiros:

- `lib/ui-text.ts` — traduções da interface (homepage, navegação, terminal, estudos de caso, galeria, etc.).
- `lib/project-translations.ts` — versões inglesas dos sete projetos e legendas das capturas.
- `lib/projects.ts` — dados originais em português, URLs e ordem dos projetos.
- `components/language-provider.tsx` — preferência de idioma e contexto React.

**Nota:** as capturas reais do CodeViso contêm texto dentro das próprias imagens, pelo que a mudança de idioma não altera o conteúdo gráfico dessas capturas. O CV também mantém o seu idioma original (inglês).

## Currículo

O currículo fornecido está guardado em `public/Pedro_Pacheco_CV.pdf` e pode ser descarregado nos botões **Descarregar CV / Download CV** do hero e da secção de contacto. Para o atualizar no futuro, basta substituir esse ficheiro mantendo o nome.

## Projetos

1. **SIGE DEALL** — principal projeto, com diagrama conceptual e sem screenshots nem código privado.
2. **CodeViso** — estudo de caso com 10 capturas, divididas em grupos e com ampliação.
3. **Fredemundus Residence** — landing page com link https://fredemundus.pt/.
4. **Anchor Partners** — website profissional.
5. **Bala Certeira** — website de curta-metragem.
6. **Music App** — Android / Kotlin, repositório em https://github.com/pedropacheco004/Music-APP.
7. **SHIFT** — web-documentário.

## Personalização

- `components/portfolio-home.tsx` — composição da homepage, animações, filtros e secções.
- `components/site-header.tsx` — navbar e seletor de idiomas.
- `components/project-case-study.tsx` — conteúdo dos estudos de caso em PT/EN.
- `components/project-visual.tsx` — capas ilustrativas e conceitos visuais.
- `components/project-gallery.tsx` — galeria de screenshots.
- `components/terminal.tsx` — terminal interativo com comandos disponíveis em ambos os idiomas.
- `app/globals.css` — estilos responsivos e dos botões CV / idioma.

## Publicação

Enviar **o conteúdo de `portfolio-dev/`** para um repositório GitHub e importar esse repositório na Vercel com o preset Next.js. A pasta `node_modules` e os ficheiros `.next` são gerados pelas ferramentas e não devem ser enviados ao GitHub (já estão no `.gitignore`).

Este ZIP não contém o código da plataforma privada SIGE DEALL nem informação interna dessa plataforma.
