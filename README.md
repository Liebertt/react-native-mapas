# app06 — Mapas React Native (Expo)

Este repositório contém um projeto React Native criado com Expo para demonstrar mapas e marcadores. O objetivo deste README é explicar como instalar, executar e desenvolver localmente.

## Conteúdo

- `App.js` - Ponto de entrada do aplicativo (componente principal / navegação).
- `index.js` - Registro do app.
- `MapaFatecCotia.js` - Mapa de exemplo (componente para visualização de um local específico).
- `MapaComMarcadores.js` - Exemplo mostrando marcadores no mapa.
- `MapaInput.js` - Componente com input para interação com o mapa.
- `assets/` - Imagens e ícones do projeto.
- `package.json` - Dependências e scripts do projeto.

## Requisitos

- Node.js (recomenda-se versão LTS atual)
- npm ou Yarn
- Expo CLI (opcional mas recomendado): `npm install -g expo-cli`
- Dispositivo Android/iOS ou emulador, ou usar a opção web

Observação: para rodar em iOS você precisa de macOS com Xcode para simulador. Para Android é possível usar Android Studio (emulador) ou um dispositivo físico com depuração USB.

## Dependências principais

As dependências estão no `package.json`. Algumas dependências importantes:

- expo
- react, react-native
- react-native-maps (nativo, usado em dispositivos móveis)
- react-leaflet e leaflet (aplicações web)
- react-native-safe-area-context, react-native-screens, react-native-web

Nota: `react-leaflet` e `leaflet` funcionam na plataforma web — no mobile use `react-native-maps`.

## Instalação

Abra um terminal na pasta do projeto `app06` e execute:

```powershell
cd c:\Users\Aluno\Documents\mapas-react-native\app06
npm install
```

ou, se preferir Yarn:

```powershell
cd c:\Users\Aluno\Documents\mapas-react-native\app06
yarn install
```

## Execução

Para iniciar o servidor Metro/Expo e escolher plataforma execute os scripts definidos em `package.json`.

Rodar o projeto e abrir o painel do Expo:

```powershell
npm run start
```

Abrir diretamente no Android (com emulador ou dispositivo conectado):

```powershell
npm run android
```

Abrir no iOS (macOS somente):

```powershell
npm run ios
```

Abrir no browser (web):

```powershell
npm run web
```

Se preferir, use `expo start` diretamente.

## Notas sobre mapas

- Para mobile (Android/iOS) use `react-native-maps`. Algumas funcionalidades (como providers customizados) podem exigir configuração nativa ou permissões adicionais.
- Para web, `react-leaflet` + `leaflet` geralmente são mais adequados. Verifique os componentes que importam `react-leaflet` — eles serão ignorados na build mobile.
- Se aparecerem erros relacionados a chaves de API (ex.: Google Maps), verifique a documentação do provedor e adicione as chaves nas configurações nativas do projeto ou nas variáveis de ambiente conforme necessário.

## Dicas de desenvolvimento

- Reinicie o bundler caso altere dependências nativas: `expo start -c` (limpa cache).
- Use `expo doctor` para detectar problemas de versão/compatibilidade.
- Para editar rapidamente, abra a pasta `app06` no VS Code.

## Solução de problemas comuns

- Erro ao iniciar o Metro: feche processos node/expo e rode `npm run start` novamente.
- Problemas com `react-native-maps`: confira a versão do SDK do Expo e a compatibilidade; algumas APIs exigem configurações nativas.
- Erros ao usar `react-leaflet` no mobile: este pacote é voltado para web — execute em `npm run web` para testar componentes que o utilizam.

## Testes

Este projeto não inclui uma suíte de testes automatizados. Recomenda-se criar testes unitários com Jest e testes de integração conforme o crescimento do código.

## Contribuição

Sinta-se à vontade para abrir issues e PRs. Ao contribuir, mantenha o estilo do código e atualize o `README` com mudanças relevantes.

## Licença

Sinta-se livre para escolher a licença apropriada para seu projeto. Por padrão, este repositório não declara uma licença específica.

---

Se quiser, eu posso:

- adicionar badges de status no topo (build, expo, license);
- criar um guia rápido de como adicionar uma chave do Google Maps (se estiver usando Google Maps);
- adicionar um script para checar versões compatíveis do Expo/React Native.

Diga qual desses extras você prefere que eu adicione.