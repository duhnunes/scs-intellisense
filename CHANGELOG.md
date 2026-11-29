# Changelog

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.9.0...0.10.0)
### Features

* color .mat, text .tobj, .soundref and .bank.guids files ([14091ab](https://github.com/duhnunes/scs-intellisense/commit/14091ab4a6c2934df1985a2482cd08a40e2f5545))
* **diagnostics:** warn about pointers to nameless units that don't exist ([8869e59](https://github.com/duhnunes/scs-intellisense/commit/8869e595da3dc4f31ead87597cacb0845193850a))
* **navigation:** follow [@include](https://github.com/include) for nameless units ([6015b65](https://github.com/duhnunes/scs-intellisense/commit/6015b65ae884d031bb87ea2fcc8342d648553ab0))
* turn completion and hover on by default and add Report Issue on GitHub ([c891df7](https://github.com/duhnunes/scs-intellisense/commit/c891df77a84e7619adb4f573b918bcf4b187dc97))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.8.0...0.9.0)
### Features

* **completion:** suggest a sound bank's events after its # ([93377b2](https://github.com/duhnunes/scs-intellisense/commit/93377b24e3b621f2704e4030bef05b55dc4f7bb9))
* **diagnostics:** fix a quoted number by removing its quotes ([20ed891](https://github.com/duhnunes/scs-intellisense/commit/20ed8916f716575cbcf606db2cdcbb6237152a2b))
* **diagnostics:** warn about values their type can't hold ([1206f95](https://github.com/duhnunes/scs-intellisense/commit/1206f9503158c321fefb31a84263802ed7b1cab5))
* **icons:** add .bank.guids, drop .scs ([9033f08](https://github.com/duhnunes/scs-intellisense/commit/9033f08bf98dbaf90d3235c42d2d5d0bbbeb8564))
* **navigation:** follow sound bank in .soundref files and `#events` ([ec3fc20](https://github.com/duhnunes/scs-intellisense/commit/ec3fc20201e4cbc1a43b33b1f057b8631419625a))
* **navigation:** open files named in .mat, .tobj and .soundref files ([b96a41b](https://github.com/duhnunes/scs-intellisense/commit/b96a41be94e2b09fbd6f2b7d8d8e7b11e7cab7ed))
* **navigation:** treat volatile_link_ptr as a pointer ([62cc220](https://github.com/duhnunes/scs-intellisense/commit/62cc22099e0e2deac4e83bed41fbfb52aac9f27a))

### Bug Fixes

* **reader:** report a missing : right after the attribute key ([702c104](https://github.com/duhnunes/scs-intellisense/commit/702c1046f25bad1bb0852f727a27d85e62a069b1))
* **reader:** report a missing { right after the unit name ([b0b705c](https://github.com/duhnunes/scs-intellisense/commit/b0b705c877cde0b76c4af9ecd28049f3ccac7b0f))
* **reader:** report a value quote that never closes, on its text

### Performance Improvements

* **index:** don't open compiled .tobj files (a .dds of the same name beside them)

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.7.0...0.8.0)
### Features

* **completion:** suggest .sui files and folders in [@include](https://github.com/include) paths ([3ea5800](https://github.com/duhnunes/scs-intellisense/commit/3ea580093d07ad3ca248a3727af8de3b6ed38b6f))
* **completion:** suggest file paths and same-file units for pointers ([07c6914](https://github.com/duhnunes/scs-intellisense/commit/07c691495e8e3c4814d4ab2a4bd0fe04da4ecff6))
* **completion:** suggest the valid values of enum attributes ([d943e88](https://github.com/duhnunes/scs-intellisense/commit/d943e88f679a5d4329c2209dddbf60c4411dcfa4))
* **diagnostics:** warn about attribute keys the class doesn't have ([c422fb8](https://github.com/duhnunes/scs-intellisense/commit/c422fb83f026870496da0ae2e1d146ac70e472f6))
* **diagnostics:** warn about enum values the attribute doesn't list ([685d41b](https://github.com/duhnunes/scs-intellisense/commit/685d41b2baa63788e436b73e3030a1fab2ee236f))
* **index:** give .sui fragments the class of the unit including them ([7f97e68](https://github.com/duhnunes/scs-intellisense/commit/7f97e68ed8b84f0985b596c3d421a95fb71f1e7b))
* **moves:** save the files a move edits, by type and count ([8d737b4](https://github.com/duhnunes/scs-intellisense/commit/8d737b464df3930d747d76e7549db1811222aae0))
* **navigation:** follow moves in .mat and .tobj files, mark and undo them ([5b3166a](https://github.com/duhnunes/scs-intellisense/commit/5b3166a8ee8834bbdd398a7a2b0f500fe4a08a18))
* **navigation:** follow moves in .mat and .tobj files, mark changed lines ([18ff3d6](https://github.com/duhnunes/scs-intellisense/commit/18ff3d656376a7c9f8bf26d1cde88ce1c4b9b6bb))
* **navigation:** go to definition, find references and rename units ([e62ed28](https://github.com/duhnunes/scs-intellisense/commit/e62ed280d8e39c4e604708e282b1f086146b7593))
* **navigation:** mae file paths Ctrl+click links ([6dbbb5f](https://github.com/duhnunes/scs-intellisense/commit/6dbbb5f24ffad0849b7a7b4e363df6df10546e72))
* **navigation:** open te file a path names, and list who uses it ([89558ad](https://github.com/duhnunes/scs-intellisense/commit/89558adbefab136925c674a92b6611cfdf1b73d5))
* **rdx:** add a unified framework entry package ([d7c8d95](https://github.com/duhnunes/scs-intellisense/commit/d7c8d958c91a39655b82da31efccc476053f5d29))
* **schema:** read scs-schema format v3, with every class of the game ([e875d18](https://github.com/duhnunes/scs-intellisense/commit/e875d181c1fc7cc7af5817a3098b3fd11ddfec59))

### Bug Fixes

* **docs:** update RDX and consolidate pnpm release approvals ([63e5b5b](https://github.com/duhnunes/scs-intellisense/commit/63e5b5b34c815e34c49993583047535bd204557c))
* **index:** resolve relative pats in te mod's oter parrts too ([36fa836](https://github.com/duhnunes/scs-intellisense/commit/36fa836f51fc06d58cf058758660f831dc1f5180))
* **log:** list every settingss at startup and on each change ([70fba87](https://github.com/duhnunes/scs-intellisense/commit/70fba87814209b058ffd99ff3c91e9273b528623))
* **moves:** wait for the folders to be read before updating paths ([0bf6c60](https://github.com/duhnunes/scs-intellisense/commit/0bf6c60ed87a20bfa7a9c68030935b08b635c082))
* **navigation:** make the whole unit name the Ctrl+click link ([cc06a49](https://github.com/duhnunes/scs-intellisense/commit/cc06a493f87bf37e9e1e59b8f25bc12c57114f42))
* **paths:** resolve paths across te archives of an extracted game ([4153706](https://github.com/duhnunes/scs-intellisense/commit/4153706f1281d969fbd11a0371ca86ba6a6c2197))
* **reader:** read 'key : value' and values on the line after the colon ([4c2ee38](https://github.com/duhnunes/scs-intellisense/commit/4c2ee38f2078aa03e8ceaa95bae7caf296c58f4c))
* **schema:** stop reporting an update when the manifest didn't change ([a597a49](https://github.com/duhnunes/scs-intellisense/commit/a597a4958b39ceaf0fd855f2b0ec75a431ebccec))

### Performance Improvements

* **index:** hold the whole extracted game without slowing down ([4b34981](https://github.com/duhnunes/scs-intellisense/commit/4b34981c2b6935ce60dbac317bc998804c7fc281))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.6.1...0.7.0)
### Features

* **deagnostics:** add quick fixes for problems with one certain fix ([b690707](https://github.com/duhnunes/scs-intellisense/commit/b69070752ebe0aaa4b7c25a54d56503c39c77c29))
* **formatter:** add Format Selection and make the extension the default formatter for .sii/.sui ([1cee7b3](https://github.com/duhnunes/scs-intellisense/commit/1cee7b38f0324775bee645d0774d8609190fed64))
* **formatter:** follow the editor's identation and add Ident Units ([442448f](https://github.com/duhnunes/scs-intellisense/commit/442448f3df2db432b3e011ffe2fc62acf450a10b))
* **formatter:** format .sii/.sui on save, with no settings to add ([dcfdd84](https://github.com/duhnunes/scs-intellisense/commit/dcfdd845d3d635c6bf27242bab22c78e43057dfe))
* **logging:** log levels, standard log codes and Copy Bug Report Info ([61a1d41](https://github.com/duhnunes/scs-intellisense/commit/61a1d41fec9dc27c246eb8a379e0ba41c45f504f))
* **settings:** apply every setting without a window reload ([4dfffb5](https://github.com/duhnunes/scs-intellisense/commit/4dfffb58ba92329f12b1eaade5620b0b810e9854))

### Bug Fixes

* **client:** stop coloring bracets inside comments and string ([390b492](https://github.com/duhnunes/scs-intellisense/commit/390b492b8d7a0f780c6a8e6e8fd4a43bab4f8318))
* **highlighting:** scope semantic highlighting to .sii/.sui without writing settings ([bc8dc55](https://github.com/duhnunes/scs-intellisense/commit/bc8dc5578e843a0cdba92dbe8eefe3aeef6b7f20))
* **logging:** stop dropping the server's startup log entries ([1201ef9](https://github.com/duhnunes/scs-intellisense/commit/1201ef96b74045b02379328b4da4bffad513e15a))
* **loggin:** include indent units and indentation in bug reports ([1355b3a](https://github.com/duhnunes/scs-intellisense/commit/1355b3a637defb670aa7a1813741929411f85d11))

### Refactors

* **icons:** readjust size to file icons ([003c6fb](https://github.com/duhnunes/scs-intellisense/commit/003c6fb3c1d338675e8664b0f261dd039f8f1db0))
* **settings:** group settings into sections ([9ca0a9a](https://github.com/duhnunes/scs-intellisense/commit/9ca0a9a13ae68f8c9b90c5db13e99c6979a24911))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.6.1...0.8.0)
### Features

* **deagnostics:** add quick fixes for problems with one certain fix ([b690707](https://github.com/duhnunes/scs-intellisense/commit/b69070752ebe0aaa4b7c25a54d56503c39c77c29))
* **formatter:** add Format Selection and make the extension the default formatter for .sii/.sui ([1cee7b3](https://github.com/duhnunes/scs-intellisense/commit/1cee7b38f0324775bee645d0774d8609190fed64))
* **formatter:** follow the editor's identation and add Ident Units ([442448f](https://github.com/duhnunes/scs-intellisense/commit/442448f3df2db432b3e011ffe2fc62acf450a10b))
* **formatter:** format .sii/.sui on save, with no settings to add ([dcfdd84](https://github.com/duhnunes/scs-intellisense/commit/dcfdd845d3d635c6bf27242bab22c78e43057dfe))
* **logging:** log levels, standard log codes and Copy Bug Report Info ([61a1d41](https://github.com/duhnunes/scs-intellisense/commit/61a1d41fec9dc27c246eb8a379e0ba41c45f504f))
* **settings:** apply every setting without a window reload ([4dfffb5](https://github.com/duhnunes/scs-intellisense/commit/4dfffb58ba92329f12b1eaade5620b0b810e9854))

### Bug Fixes

* **client:** stop coloring bracets inside comments and string ([390b492](https://github.com/duhnunes/scs-intellisense/commit/390b492b8d7a0f780c6a8e6e8fd4a43bab4f8318))
* **highlighting:** scope semantic highlighting to .sii/.sui without writing settings ([bc8dc55](https://github.com/duhnunes/scs-intellisense/commit/bc8dc5578e843a0cdba92dbe8eefe3aeef6b7f20))
* **logging:** stop dropping the server's startup log entries ([1201ef9](https://github.com/duhnunes/scs-intellisense/commit/1201ef96b74045b02379328b4da4bffad513e15a))
* **loggin:** include indent units and indentation in bug reports ([1355b3a](https://github.com/duhnunes/scs-intellisense/commit/1355b3a637defb670aa7a1813741929411f85d11))

### Refactors

* **icons:** readjust size to file icons ([003c6fb](https://github.com/duhnunes/scs-intellisense/commit/003c6fb3c1d338675e8664b0f261dd039f8f1db0))
* **settings:** group settings into sections ([9ca0a9a](https://github.com/duhnunes/scs-intellisense/commit/9ca0a9a13ae68f8c9b90c5db13e99c6979a24911))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.6.1...0.7.0)
### Features

* **deagnostics:** add quick fixes for problems with one certain fix ([b690707](https://github.com/duhnunes/scs-intellisense/commit/b69070752ebe0aaa4b7c25a54d56503c39c77c29))
* **formatter:** add Format Selection and make the extension the default formatter for .sii/.sui ([1cee7b3](https://github.com/duhnunes/scs-intellisense/commit/1cee7b38f0324775bee645d0774d8609190fed64))
* **formatter:** follow the editor's identation and add Ident Units ([442448f](https://github.com/duhnunes/scs-intellisense/commit/442448f3df2db432b3e011ffe2fc62acf450a10b))
* **formatter:** format .sii/.sui on save, with no settings to add ([dcfdd84](https://github.com/duhnunes/scs-intellisense/commit/dcfdd845d3d635c6bf27242bab22c78e43057dfe))
* **logging:** log levels, standard log codes and Copy Bug Report Info ([61a1d41](https://github.com/duhnunes/scs-intellisense/commit/61a1d41fec9dc27c246eb8a379e0ba41c45f504f))
* **settings:** apply every setting without a window reload ([4dfffb5](https://github.com/duhnunes/scs-intellisense/commit/4dfffb58ba92329f12b1eaade5620b0b810e9854))

### Bug Fixes

* **client:** stop coloring bracets inside comments and string ([390b492](https://github.com/duhnunes/scs-intellisense/commit/390b492b8d7a0f780c6a8e6e8fd4a43bab4f8318))
* **highlighting:** scope semantic highlighting to .sii/.sui without writing settings ([bc8dc55](https://github.com/duhnunes/scs-intellisense/commit/bc8dc5578e843a0cdba92dbe8eefe3aeef6b7f20))
* **logging:** stop dropping the server's startup log entries ([1201ef9](https://github.com/duhnunes/scs-intellisense/commit/1201ef96b74045b02379328b4da4bffad513e15a))
* **loggin:** include indent units and indentation in bug reports ([1355b3a](https://github.com/duhnunes/scs-intellisense/commit/1355b3a637defb670aa7a1813741929411f85d11))

### Refactors

* **icons:** readjust size to file icons ([003c6fb](https://github.com/duhnunes/scs-intellisense/commit/003c6fb3c1d338675e8664b0f261dd039f8f1db0))
* **settings:** group settings into sections ([9ca0a9a](https://github.com/duhnunes/scs-intellisense/commit/9ca0a9a13ae68f8c9b90c5db13e99c6979a24911))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.6.0...0.6.1)

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.5.0...0.6.0)
### Features

* **client:** add manual schema-refresh command ([9c788b4](https://github.com/duhnunes/scs-intellisense/commit/9c788b4e61ecb399356e4822bc2806c57270566e))
* **formatter:** add Check Formatting and Format All Files commands ([7593232](https://github.com/duhnunes/scs-intellisense/commit/75932325deb1480dbf1638e26c897d9eeab53f66))
* **formatter:** add experimental Format Document support for .sii/.sui files ([34452af](https://github.com/duhnunes/scs-intellisense/commit/34452af83d573519dbcf5128488e40e15748fec2))
* **hover:** add class_name and attribute_key hover support ([6197184](https://github.com/duhnunes/scs-intellisense/commit/6197184f92ba684f230aa50dd46f72c7bc54eb28))
* **hover:** add class_name and attribute_key hover support ([3a444bd](https://github.com/duhnunes/scs-intellisense/commit/3a444bd593e3343cbcf1ea79a594b15e05578d11))
* **icons:** Add new icons to improve icons-system ([8210d38](https://github.com/duhnunes/scs-intellisense/commit/8210d38665d2f3df7b552ec3b16367809a0f5b5b))
* **parser:** support .sui files that hold bare attributes ([00127fb](https://github.com/duhnunes/scs-intellisense/commit/00127fb61c974fd5d7306fa577564faed1c30592))
* **parser:** support namespaced class names (ui::, hcd::) ([13143c2](https://github.com/duhnunes/scs-intellisense/commit/13143c23231172649b23eb8c54108b2584d25f0b))
* **schema:** adapt completion/hover to the new scs-schema v2 format, add experimental toggles ([65ce29c](https://github.com/duhnunes/scs-intellisense/commit/65ce29cb997ae828316ad133fbf770275f0771dc))
* **schema:** add fetch timeout so a stuck connection can't block completion forever ([4c45498](https://github.com/duhnunes/scs-intellisense/commit/4c45498c0a5e03a0ce947efc5938e2cf6228f087))
* **schema:** add manifest fetch/cache system with manual refresh command ([2a220ba](https://github.com/duhnunes/scs-intellisense/commit/2a220bac437032addcef21301788f5df637d25a3))
* **server:** add completion to class_name and attribute_key ([af96c08](https://github.com/duhnunes/scs-intellisense/commit/af96c0813fd1ca4a8e4ca8d459c0676dd18085a7))
* **server:** support top-level [@include](https://github.com/include) directives in SII parsing ([494dc67](https://github.com/duhnunes/scs-intellisense/commit/494dc67c7256111c8add98e211b499ff870b4685))
* **server:** wire hover, completion, and diagnostics into the language server ([76ed2b5](https://github.com/duhnunes/scs-intellisense/commit/76ed2b58ba5131512986a5377b0a93c0cc26436b))
* **settings:** add configurable diagnostic severities and fetch timeout ([674485b](https://github.com/duhnunes/scs-intellisense/commit/674485b5bb5ab4e86282f483728df25e8958349c))
* **symbols:** add Document Symbols for the Outline view, breadcrumbs, and Go to Symbols ([7408e0e](https://github.com/duhnunes/scs-intellisense/commit/7408e0efa8ca886112298cec62fe10ce88c22d9a))
* **validation:** flag duplicate SiiNunit blocks and duplicate unit names ([919a7e7](https://github.com/duhnunes/scs-intellisense/commit/919a7e79e6c8d4174c3383210c51bd819d4a003e))

### Bug Fixes

* **client:** fix warning from language-configuration.json ([d1c7c51](https://github.com/duhnunes/scs-intellisense/commit/d1c7c51a4f3a8dc5246b7ab4a5ec3d9e2cada5f4))
* **completion:** stop wordBaseSugestion for sii and sui files ([b521118](https://github.com/duhnunes/scs-intellisense/commit/b521118e0f0c90ecf47344b000ffa70ca5e971e2))
* **diagnostic:** accept unit names wrapped in double quotes ([771ab4d](https://github.com/duhnunes/scs-intellisense/commit/771ab4d10071e17fac5ceabb555efc3f78afceee))
* **diagnostic:** allow uppercase in unit names starting with '_nameless.' ([c25f7eb](https://github.com/duhnunes/scs-intellisense/commit/c25f7eb96bf006828db10e042c1c6dd314d307fc))
* **diagnostic:** report uppercase in unit name tokens as a hint ([f4c19d8](https://github.com/duhnunes/scs-intellisense/commit/f4c19d86fd4270d7f0fd2002af675868ff6b8e7b))
* **formatter:** eep [@include](https://github.com/include) at column 0 and trailing comments on their line ([341e819](https://github.com/duhnunes/scs-intellisense/commit/341e8197940b7bd5a4b9a2a4a64e4eee46b6341a))
* **icons:** Add pma icon ([41e48d5](https://github.com/duhnunes/scs-intellisense/commit/41e48d5ad1d6ebf78bb0ae12ef6cfd6aca79c9a4))
* **logger:** prevent duplicate server log output and centralize logger behavior ([0b284a0](https://github.com/duhnunes/scs-intellisense/commit/0b284a04cde4f7d9056000fe9e42db0419cfc868))
* **package:** fix a typo ([f6cff2b](https://github.com/duhnunes/scs-intellisense/commit/f6cff2b5717d8d2319e16df6a072e4848c26a75b))
* **parser:** report a unit whose closing brace is missing ([12ea048](https://github.com/duhnunes/scs-intellisense/commit/12ea0481ab063016789edb39ad5a221cd3614c0a))
* **reader:** decouple className tokenization from character validation ([e2c679e](https://github.com/duhnunes/scs-intellisense/commit/e2c679eab7567eb73a7384d0c5d32b4ed7b53b0e))
* **schema:** prune stale/orphaned schema cache files on manifest change ([318ef95](https://github.com/duhnunes/scs-intellisense/commit/318ef956926daf53a890cd4cd269b65c3596fa08))
* **server:** improve SII validation diagnostics and recovery ([9ea00c4](https://github.com/duhnunes/scs-intellisense/commit/9ea00c41f05fb8773ca04276d2001a9e96b7f39a))

### Refactors

* **completion:** export formatAttributeType for reuse by hover ([f183da7](https://github.com/duhnunes/scs-intellisense/commit/f183da7dd0d37e4ee996fec8db3bc9df30662d26))
* **diagnostic:** rename validation/ to diagnostic/, add severity support ([b5b9b0f](https://github.com/duhnunes/scs-intellisense/commit/b5b9b0f42f42e79d6f2667526dbb65ccaabe71f9))
* **server:** consolidate SII parsing interfaces and remove structure dependency ([3df10c6](https://github.com/duhnunes/scs-intellisense/commit/3df10c6eed87174fd243d20bbf058cd9f2eea2b2))
* **server:** split SII validation into business rules and parser issues ([c4c5f1b](https://github.com/duhnunes/scs-intellisense/commit/c4c5f1b6da2558d5a0b5d711976ecb9fd8df9ad4))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.4.0...0.5.0)
### Features

* **parser:** add colon position tracking in class header ([0c020cf](https://github.com/duhnunes/scs-intellisense/commit/0c020cf8a9fd70a3816317f8536482e5eda419e9))
* **praser:** capture colonPos correctly in class header ([d83488a](https://github.com/duhnunes/scs-intellisense/commit/d83488ae795b6077db2eda51001b12af38f96e82))
* **semantic:** modularize scanners for comments, keywords, classes and attributes ([38c11ef](https://github.com/duhnunes/scs-intellisense/commit/38c11efdf858ecf2bf628b60c5d817659c203549))
* **server:** support partial SII parsing for live semantic highlighting ([5e4c088](https://github.com/duhnunes/scs-intellisense/commit/5e4c088b5cfa392f1dd31ace0fddb5d28fec7178))

### Refactors

* centralize SII/SUI document reading ([2b3e377](https://github.com/duhnunes/scs-intellisense/commit/2b3e3771bbd9e6e07bbcdbfb71f209a27ad41000))
* **server:** remove AJV and use SII reader for validation ([028e41f](https://github.com/duhnunes/scs-intellisense/commit/028e41f2892b3b3d8cdcb0868cdf78f59adc68ad))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.3.1...0.4.0)
### Features

* **parser:** accumulate and display multiple validation errors ([a4e89cb](https://github.com/duhnunes/scs-intellisense/commit/a4e89cb4261aaab3b77834bc9d599086cade6ff2))
* **validation:** add support for .sui schema validation ([a6c3d95](https://github.com/duhnunes/scs-intellisense/commit/a6c3d957c35ee3efb0be7aaaeab28b11a22c3ed1))

### Bug Fixes

* **parse:** prevent header errors from leaking into class body parsing ([c491ae4](https://github.com/duhnunes/scs-intellisense/commit/c491ae415c4a2733c13e17187dc658f904b38424))
* **validation:** align empty .sii handling with schema by returning empty magicMark and allowing empty clsses ([4a87e06](https://github.com/duhnunes/scs-intellisense/commit/4a87e06da0e58d3e17e6ac7f16ba4ee82ed5effe))
* **validation:** allow numeric array indices in attribute keys ([3a1ca40](https://github.com/duhnunes/scs-intellisense/commit/3a1ca404dc8dba83ff1752999417f9b1bfcd6f68))
* **validation:** allow unitName to start with dot. ([db4eac2](https://github.com/duhnunes/scs-intellisense/commit/db4eac2a0c95e22e0e17fc9071b373ad022822e7))
* **validation:** fix to accept [] in keys ([03a83d8](https://github.com/duhnunes/scs-intellisense/commit/03a83d8752cd9cbefaa3df33a6b08d021535abff))
* **validation:** ignore comments during document parsing ([e575430](https://github.com/duhnunes/scs-intellisense/commit/e57543046c1da6661edc084a756206f3c6b3f52a))

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/0.3.0...0.3.1)

[compare changes](https://github.com/duhnunes/scs-intellisense/compare/v0.2.0...0.3.0)
### Features

* **parser:** add ValidationError with precise diagnostics for class header parsing ([aeb2336](https://github.com/duhnunes/scs-intellisense/commit/aeb233681175279d5c3e4d93d402a251b712afea))

### Bug Fixes

* **parser:** enforce colon between className nd unitName ([bd90e1b](https://github.com/duhnunes/scs-intellisense/commit/bd90e1b1660a189b1b11f053c112169c08114206))

## [0.2.0](https://github.com/duhnunes/scs-intellisense/compare/0.1.1...v0.2.0) (2026-06-07)

### Features

* **client:** add .sii/.sui and refresh docs/assets ([ba23299](https://github.com/duhnunes/scs-intellisense/commit/ba2329945a168f5365e2509c7e4e24d3a61b71d1))

### Bug Fixes

* **parser:** ignore block comments inside class bodies when parsing attributes ([d4ad1fd](https://github.com/duhnunes/scs-intellisense/commit/d4ad1fdd4c47595ccfcacefc8579003ae423da91))
* **semantic:** emit token segments for owner_ptr/linkptr without coloring dots ([4ffd933](https://github.com/duhnunes/scs-intellisense/commit/4ffd933492a43bb342dd14aec3d6923451996a06))
* **semantic:** support IEEE-hex floats and tokenize numeric tuples correctly ([9c14a96](https://github.com/duhnunes/scs-intellisense/commit/9c14a9622cf757c8b9bb9c144b279ea5f81ecd7e))
* **semantic:** tokenize numeric tuples and placement groups correctly ([8c26dc5](https://github.com/duhnunes/scs-intellisense/commit/8c26dc5484f89ad72f52afec81c0d537915b6212))

## 0.1.1 (2026-06-05)

### Bug Fixes

* **parser:** remove redundant initial assignment for valueEnd in attribute parser ([de0e143](https://github.com/duhnunes/scs-intellisense/commit/de0e14340e9e2b2bd618ef94d8c0c02645b3a66b))
* **semantic-highlighting:** correct block comment detectionn for /* ... */ ([c22959d](https://github.com/duhnunes/scs-intellisense/commit/c22959d34b0a5ab95dfced5599e940d68aad478c))
* **semantic-highlighting:** include array brackets in keyRange and prefer comment tokens ([1a7c2d3](https://github.com/duhnunes/scs-intellisense/commit/1a7c2d360d6145aea1726043148f2a9610166355))

## 0.1.0 (2026-06-04)

### Features

* **command:** Add commandpallet to show Output channel and to Clear Output channel messages ([5c592b7](https://github.com/duhnunes/scs-intellisense/commit/5c592b74dad98d957204479fa9a1c75337a1a5b8))
* **completion:** add global [@include](https://github.com/include) directive and semantic highlighting ([ef9dd23](https://github.com/duhnunes/scs-intellisense/commit/ef9dd23aa40bb6d48dd15cf93a2f0047ef813dab))
* **config:** sync semanticHighlighting with extension menu ([139f15c](https://github.com/duhnunes/scs-intellisense/commit/139f15cfbb223af9a319d4a9dfd6ab4d9c153f3e))
* **content:** add more content in database ([c35ac5f](https://github.com/duhnunes/scs-intellisense/commit/c35ac5fb8384ecfc4493095c51410524f42edcb5))
* **db:** add content to database ([de69160](https://github.com/duhnunes/scs-intellisense/commit/de69160697521e39fa1828c9bd5344c8afbc81f1))
* **db:** add database for completion system. ([374f7e9](https://github.com/duhnunes/scs-intellisense/commit/374f7e91d6a566c63a4f662873a5515894e431ac))

### Bug Fixes

* adjust serverModule path and add compile script ([72b1ad1](https://github.com/duhnunes/scs-intellisense/commit/72b1ad131b2837f70cb06d60bff5643e33ba468c))
* **comments:** Fix hightlightin comments ([e0ea762](https://github.com/duhnunes/scs-intellisense/commit/e0ea762d5fc5ded40a38d27e7cf0ead054622327))
* **completion:** don't show completion suggestions when cursor is inside comments ([25587b5](https://github.com/duhnunes/scs-intellisense/commit/25587b597cd4edf3d6456d7d76c33345a0bce663))
* **completion:** handle undefined attr.type and silence unused param ([7d6f594](https://github.com/duhnunes/scs-intellisense/commit/7d6f5945e800fc1328edc8b4fa0ceb38088dfe42))
* **refactor:** add pnpm-lock.yaml to last commit. ([8ff151c](https://github.com/duhnunes/scs-intellisense/commit/8ff151c46fac56ee6f81b4d76d2e893acf6738c5))
* **semantic/completion:** restore semantic highlighting and accept keys without space after colon ([cb3fc92](https://github.com/duhnunes/scs-intellisense/commit/cb3fc92a9578e6d73a893c24b5c58266b1e65867))
* **semantic:** ignore comment markers inside strings when tokenizing comments ([72419f3](https://github.com/duhnunes/scs-intellisense/commit/72419f31812d90aa1df671f1c5a87973b744f9e8))
* **semantic:** include quotes in [@include](https://github.com/include) string token ([6fec91a](https://github.com/duhnunes/scs-intellisense/commit/6fec91a08b5ab8ea168b9faa81d11ccf05b070e4))
* **semantic:** infer value types for accurate highlighting in .sii/.sui ([c44acee](https://github.com/duhnunes/scs-intellisense/commit/c44aceef2b7f523c07453dfff58ddcdf1deaf029))
* **semantic:** preserve value highlighting when followed by inline comments ([60ea53e](https://github.com/duhnunes/scs-intellisense/commit/60ea53e9575ecd9bd205bfba18c30e6c5df60804))
* **types:** fix type and delete files related to completion system ([30db31c](https://github.com/duhnunes/scs-intellisense/commit/30db31cf7d8bc23176059b44beee36e3ddeea55c))
* **workflow:** try fix problem with github actions ([6153b25](https://github.com/duhnunes/scs-intellisense/commit/6153b2562c92247a28d66a07bc7e6b2caf905eac))

### Refactors

* **completion:** move parser helpers to folder. ([d717a22](https://github.com/duhnunes/scs-intellisense/commit/d717a220a7db82ba97182cd177dd81321e06e52f))
* **parser:** extract class and attribute parsing into server/src/parser ([5cd6a0b](https://github.com/duhnunes/scs-intellisense/commit/5cd6a0b77203cd4654554d1b3e49606484174c9f))
* **parser:** move parserDocument to file with some logic to detect file extension. ([33293bf](https://github.com/duhnunes/scs-intellisense/commit/33293bfe43d7160e821f89c6ec0818b101fea946))
* **release:** rename automation script: ([0be5522](https://github.com/duhnunes/scs-intellisense/commit/0be5522e170c781967ab9fc2858b00c2981d0507))
* **server:** reorganize src layout and fix semantic types ([98070d3](https://github.com/duhnunes/scs-intellisense/commit/98070d3ee50e273a667aae25622253f6c448bb72))
* **world-defs:** rename files to class_name and add explicit undefined types ([211baae](https://github.com/duhnunes/scs-intellisense/commit/211baaeff90376c9480dd2be1d4939570b3a8cc4))

## [0.1.1](https://github.com/duhnunes/scs-intellisense/compare/0.1.0...0.1.1) (2026-06-05)

### Bug Fixes

* **parser:** remove redundant initial assignment for valueEnd in attribute parser ([de0e143](https://github.com/duhnunes/scs-intellisense/commit/de0e14340e9e2b2bd618ef94d8c0c02645b3a66b))
* **semantic-highlighting:** correct block comment detectionn for /* ... */ ([c22959d](https://github.com/duhnunes/scs-intellisense/commit/c22959d34b0a5ab95dfced5599e940d68aad478c))
* **semantic-highlighting:** include array brackets in keyRange and prefer comment tokens ([1a7c2d3](https://github.com/duhnunes/scs-intellisense/commit/1a7c2d360d6145aea1726043148f2a9610166355))

## 0.1.0 (2026-06-04)

### Features

* **command:** Add commandpallet to show Output channel and to Clear Output channel messages ([5c592b7](https://github.com/duhnunes/scs-intellisense/commit/5c592b74dad98d957204479fa9a1c75337a1a5b8))
* **completion:** add global [@include](https://github.com/include) directive and semantic highlighting ([ef9dd23](https://github.com/duhnunes/scs-intellisense/commit/ef9dd23aa40bb6d48dd15cf93a2f0047ef813dab))
* **config:** sync semanticHighlighting with extension menu ([139f15c](https://github.com/duhnunes/scs-intellisense/commit/139f15cfbb223af9a319d4a9dfd6ab4d9c153f3e))
* **content:** add more content in database ([c35ac5f](https://github.com/duhnunes/scs-intellisense/commit/c35ac5fb8384ecfc4493095c51410524f42edcb5))
* **db:** add content to database ([de69160](https://github.com/duhnunes/scs-intellisense/commit/de69160697521e39fa1828c9bd5344c8afbc81f1))
* **db:** add database for completion system. ([374f7e9](https://github.com/duhnunes/scs-intellisense/commit/374f7e91d6a566c63a4f662873a5515894e431ac))

### Bug Fixes

* adjust serverModule path and add compile script ([72b1ad1](https://github.com/duhnunes/scs-intellisense/commit/72b1ad131b2837f70cb06d60bff5643e33ba468c))
* **comments:** Fix hightlightin comments ([e0ea762](https://github.com/duhnunes/scs-intellisense/commit/e0ea762d5fc5ded40a38d27e7cf0ead054622327))
* **completion:** don't show completion suggestions when cursor is inside comments ([25587b5](https://github.com/duhnunes/scs-intellisense/commit/25587b597cd4edf3d6456d7d76c33345a0bce663))
* **completion:** handle undefined attr.type and silence unused param ([7d6f594](https://github.com/duhnunes/scs-intellisense/commit/7d6f5945e800fc1328edc8b4fa0ceb38088dfe42))
* **refactor:** add pnpm-lock.yaml to last commit. ([8ff151c](https://github.com/duhnunes/scs-intellisense/commit/8ff151c46fac56ee6f81b4d76d2e893acf6738c5))
* **semantic/completion:** restore semantic highlighting and accept keys without space after colon ([cb3fc92](https://github.com/duhnunes/scs-intellisense/commit/cb3fc92a9578e6d73a893c24b5c58266b1e65867))
* **semantic:** ignore comment markers inside strings when tokenizing comments ([72419f3](https://github.com/duhnunes/scs-intellisense/commit/72419f31812d90aa1df671f1c5a87973b744f9e8))
* **semantic:** include quotes in [@include](https://github.com/include) string token ([6fec91a](https://github.com/duhnunes/scs-intellisense/commit/6fec91a08b5ab8ea168b9faa81d11ccf05b070e4))
* **semantic:** infer value types for accurate highlighting in .sii/.sui ([c44acee](https://github.com/duhnunes/scs-intellisense/commit/c44aceef2b7f523c07453dfff58ddcdf1deaf029))
* **semantic:** preserve value highlighting when followed by inline comments ([60ea53e](https://github.com/duhnunes/scs-intellisense/commit/60ea53e9575ecd9bd205bfba18c30e6c5df60804))
* **types:** fix type and delete files related to completion system ([30db31c](https://github.com/duhnunes/scs-intellisense/commit/30db31cf7d8bc23176059b44beee36e3ddeea55c))
* **workflow:** try fix problem with github actions ([6153b25](https://github.com/duhnunes/scs-intellisense/commit/6153b2562c92247a28d66a07bc7e6b2caf905eac))

### Refactors

* **completion:** move parser helpers to folder. ([d717a22](https://github.com/duhnunes/scs-intellisense/commit/d717a220a7db82ba97182cd177dd81321e06e52f))
* **parser:** extract class and attribute parsing into server/src/parser ([5cd6a0b](https://github.com/duhnunes/scs-intellisense/commit/5cd6a0b77203cd4654554d1b3e49606484174c9f))
* **parser:** move parserDocument to file with some logic to detect file extension. ([33293bf](https://github.com/duhnunes/scs-intellisense/commit/33293bfe43d7160e821f89c6ec0818b101fea946))
* **release:** rename automation script: ([0be5522](https://github.com/duhnunes/scs-intellisense/commit/0be5522e170c781967ab9fc2858b00c2981d0507))
* **server:** reorganize src layout and fix semantic types ([98070d3](https://github.com/duhnunes/scs-intellisense/commit/98070d3ee50e273a667aae25622253f6c448bb72))
* **world-defs:** rename files to class_name and add explicit undefined types ([211baae](https://github.com/duhnunes/scs-intellisense/commit/211baaeff90376c9480dd2be1d4939570b3a8cc4))
