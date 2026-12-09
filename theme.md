# Aplicativo de Curso com IA e Gamificação - Guia de Design

Este guia documenta o **tema escuro Cyber-Gamificado** usado no aplicativo de curso com IA e gamificação. Use estes tokens e padrões para manter uma experiência de alta fidelidade e consistente em outros aplicativos.

## 🎨 Paleta de Cores

O tema é baseado em uma tonalidade extremamente escura, com cores de destaque vibrantes e brilhantes.

### Fundos Principais
| Token | Hex | Uso |
| :--- | :--- | :--- |
| **Fundo Principal** | `#0b0c15` | Fundo preto profundo principal de todas as telas. |
| **Card / Superfície Baixa** | `#111827` | Superfícies secundárias, como cards do jogador ou caixas de informações. |
| **Card / Superfície Média** | `#0f172a` | Fundo principal dos cards, com contraste ligeiramente maior. |
| **Elemento / Borda Externa** | `#1e293b` | Bordas (`borderWidth: 1`) e linhas divisórias sutis. |
| **Entrada / Sombra** | `#1e293b` | Campos de formulário e containers internos. |

### Cores de Destaque (Neon)
| Token | Hex | Significado |
| :--- | :--- | :--- |
| **Roxo Primário** | `#a855f7` | Progressão, XP e botões interativos principais. |
| **Ciano de Habilidade** | `#38bdf8` | Níveis, tags de habilidades e elementos voltados à tecnologia. |
| **Esmeralda de Sucesso** | `#10b981` | Crescimento, evolução, geração por IA e estados de sucesso. |
| **Âmbar de Alerta** | `#fbbf24` | Tempo limitado, moeda (Gemas/Moedas) e avisos. |
| **Índigo Mágico** | `#6366f1` | Ações secundárias e feitiços inativos/secundários. |

### Cores da Tipografia
| Token | Hex | Uso |
| :--- | :--- | :--- |
| **Texto Principal** | `#ffffff` | Títulos e textos de alta prioridade. |
| **Texto do Corpo** | `#f8fafc` | Conteúdo padrão de leitura e títulos dos cards. |
| **Texto Secundário** | `#94a3b8` | Subtítulos e textos descritivos. |
| **Texto Esmaecido** | `#64748b` | Placeholders, estados desativados e metadados. |

---

## ✍️ Sistema de Tipografia

Priorize contraste alto e pesos fortes para transmitir a sensação de uma interface de jogo.

| Elemento | Estilo (React Native) |
| :--- | :--- |
| **Título Principal** | `fontSize: 32, fontWeight: "900", letterSpacing: 1, color: "#fff"` |
| **Título de Seção** | `fontSize: 20, fontWeight: "900", letterSpacing: 0.5, color: "#f1f5f9"` |
| **Subtítulo** | `fontSize: 16, color: "#94a3b8", fontWeight: "400"` |
| **Título do Card** | `fontSize: 18, fontWeight: "bold", color: "#f8fafc"` |
| **Rótulo / Badge** | `fontSize: 11, fontWeight: "900", letterSpacing: 2` |

---

## 🧊 Padrões de Componentes

### 1. Atmosfera (Brilhos)
Cada tela deve ter 1–2 "brilhos" no fundo para criar profundidade.
```javascript
// Implementação em React Native
{
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#7e22ce2a", // Opacidade de 15–20% de uma cor de destaque
}
```

### 2. Cards de Alta Fidelidade
Os cards combinam fundos profundos, bordas sutis e sombras brilhantes.
*   **Borda:** `borderWidth: 1, borderColor: "#1e293b"`
*   **Raio:** `borderRadius: 24` ou `32`
*   **Sombra:**
    ```javascript
    shadowColor: "#a855f7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2, // Elevar para 0.5+ em elementos ativos
    shadowRadius: 20,
    ```

### 3. Elementos de Glassmorphism
Use em badges e cápsulas para deixar o fundo/brilhos aparecerem.
*   **Fundo:** Use uma cor de destaque com 15–20% de opacidade (ex.: `#0ea5e933`).
*   **Espaçamento:** `paddingHorizontal: 12, paddingVertical: 6`.
*   **Borda:** `borderRadius: 12`.

### 4. Botões Interativos
Os botões devem parecer sólidos e responsivos.
*   **Principal:** Cor de destaque sólida com uma sombra correspondente.
*   **Secundário:** Contornado com `#1e293b` ou com fundo semitransparente.
*   **Feedback:** Use `activeOpacity={0.8}` ou `0.9` para uma escala ou escurecimento suave.

---

## 💎 Iconografia
*   **Funcional:** Use `lucide-react-native` (espessura do traço: 2).
*   **Decorativa:** Use **assets isométricos 3D** (estilo low-poly ou alto brilho).
    *   *Exemplos:* moedas douradas, gemas facetadas, livros encadernados em couro e esferas de cristal.

---

## 🎮 Regras de UX de Gamificação
1.  **Nunca use preto puro:** Sempre use `#0b0c15` ou tonalidades profundas semelhantes para manter a sensação premium.
2.  **Toda ação precisa de uma recompensa:** ganhos de XP, badges de nível ou mudanças visuais (Evolução da Base) devem acompanhar a maioria das conclusões.
3.  **Hierarquia de importância:** Use o **Roxo Primário** para a ação que o usuário deve realizar com mais frequência e o **Esmeralda** para ações mágicas relacionadas à IA.

---

## 🏗️ Evolução Visual (Estados de Progressão)
A interface deve mudar visualmente conforme o usuário progride.

*   **Evolução da Base:** Comece com uma simples "Tenda Nômade" (`tent.png`). No nível 10, evolua para "O Posto Avançado" (`outpost.png`) e, por fim, para uma "Cidadela" ou "Santuário".
*   **Escala de XP:** Use `#a855f7` (Roxo) para preencher barras de progresso e mude para `#fbbf24` (Âmbar) em estados especiais de "Sobrecarga" ou "Maestria".

## ⚡ Estados Dinâmicos da Interface
*   **Inativo/Bloqueado:** Use `opacity: 0.8` com uma borda em **Índigo Mágico** (`#6366f1`).
*   **Ativo/Selecionado:** Adicione uma sombra brilhante (`shadowOpacity: 0.3+`) e uma borda vibrante em **Roxo Primário** ou **Esmeralda de Sucesso**.
*   **Carregando:** Use `#10b981` (Esmeralda) no `ActivityIndicator` para indicar que a "magia da IA" está acontecendo.
