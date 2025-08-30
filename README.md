# Sistema de Cadastro COP-30

## Descrição
Sistema web para cadastro e gerenciamento de participantes da Conferência das Nações Unidas sobre Mudanças Climáticas (COP-30) em Belém, 2024.

## Funcionalidades Implementadas

### 1. Validação de Formulário
- **Campos obrigatórios**: Nome, email e senha são validados
- **Validação de nome**: Mínimo 2 caracteres, apenas letras e espaços
- **Validação de email**: Formato válido e verificação de duplicatas
- **Validação de senha**: Mínimo 6 caracteres
- **Feedback visual**: Campos com erro ficam vermelhos com mensagens explicativas
- **Prevenção de envio**: Formulário não é enviado se houver erros

### 2. Lista Dinâmica de Participantes
- **Adição automática**: Participantes válidos são adicionados à lista
- **Exibição completa**: Nome, email e data/hora de cadastro
- **Remoção individual**: Botão de lixeira para cada participante
- **Confirmação de remoção**: Diálogo de confirmação antes de remover
- **Animações**: Efeitos visuais para adição e remoção

### 3. Interface e Experiência do Usuário
- **Design responsivo**: Bootstrap 5 para compatibilidade mobile
- **Tema COP-30**: Cores verdes e elementos visuais relacionados ao meio ambiente
- **Notificações**: Alertas de sucesso após cadastro
- **Contadores dinâmicos**: Estatísticas atualizadas em tempo real
- **Loading states**: Indicadores visuais durante processamento

### 4. Funcionalidades Extras
- **Exportação de dados**: Botão para baixar lista em formato JSON
- **Efeito de digitação**: Animação no título principal
- **Validação em tempo real**: Feedback imediato durante digitação
- **Persistência visual**: Estados de validação mantidos

## Estrutura de Arquivos

```
cop30-cadastro/
├── index.html          # Estrutura HTML principal
├── style.css           # Estilos customizados e tema COP-30
├── script.js           # Lógica JavaScript e manipulação DOM
└── README.md           # Esta documentação
```

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilos customizados com animações e transições
- **JavaScript ES6+**: Programação orientada a objetos e manipulação DOM
- **Bootstrap 5**: Framework CSS para responsividade
- **Bootstrap Icons**: Ícones vetoriais

## Como Usar

1. **Abrir a aplicação**: Abra o arquivo `index.html` em um navegador web
2. **Preencher formulário**: Digite nome, email e senha nos campos obrigatórios
3. **Validação automática**: Erros são mostrados em tempo real
4. **Cadastrar participante**: Clique em "Cadastrar Participante" se todos os campos estiverem válidos
5. **Gerenciar lista**: Use o botão de lixeira para remover participantes
6. **Exportar dados**: Clique em "Exportar" para baixar a lista completa

## Validações Implementadas

### Nome
- ✅ Campo obrigatório
- ✅ Mínimo 2 caracteres
- ✅ Apenas letras e espaços permitidos

### Email
- ✅ Campo obrigatório
- ✅ Formato válido (usuario@dominio.com)
- ✅ Verificação de duplicatas

### Senha
- ✅ Campo obrigatório
- ✅ Mínimo 6 caracteres

## Recursos Visuais

- **Cores temáticas**: Verde (sustentabilidade) e azul (confiança)
- **Ícones contextuais**: Bootstrap Icons para melhor UX
- **Animações suaves**: Transições CSS para interações
- **Feedback visual**: Estados de sucesso, erro e loading
- **Layout responsivo**: Adaptável a diferentes tamanhos de tela

## Compatibilidade

- ✅ Navegadores modernos (Chrome, Firefox, Safari, Edge)
- ✅ Dispositivos móveis e tablets
- ✅ Acessibilidade básica implementada

## Demonstração das Funcionalidades

A aplicação foi testada e validada com:
- ✅ Cadastro de participantes válidos
- ✅ Validação de campos obrigatórios
- ✅ Validação de formato de email
- ✅ Prevenção de emails duplicados
- ✅ Remoção de participantes
- ✅ Atualização de contadores
- ✅ Responsividade em diferentes telas
- ✅ Notificações de sucesso e erro

## Desenvolvido para
**COP-30 Belém 2024** - Conferência das Nações Unidas sobre Mudanças Climáticas

