# Changelog

## [0.30.2](https://github.com/afonsocraposo/visto/compare/v0.30.1...v0.30.2) (2026-12-03)


### Bug Fixes

* show stats without counting up from zero ([#84](https://github.com/afonsocraposo/visto/issues/84)) ([d5496f9](https://github.com/afonsocraposo/visto/commit/d5496f9128d359f317b1b522af35c2333de86000))

## [0.30.1](https://github.com/afonsocraposo/visto/compare/v0.30.0...v0.30.1) (2026-12-03)


### Bug Fixes

* keep the app loadable after a deploy ([#82](https://github.com/afonsocraposo/visto/issues/82)) ([52b0eb3](https://github.com/afonsocraposo/visto/commit/52b0eb3a19fdaa8a9500d9df95f230afd8f0a4d9))

## [0.30.0](https://github.com/afonsocraposo/visto/compare/v0.29.2...v0.30.0) (2026-12-02)


### Features

* watch stats, instance ranking and a what's new dialog ([#80](https://github.com/afonsocraposo/visto/issues/80)) ([f8ebd04](https://github.com/afonsocraposo/visto/commit/f8ebd044bccbbe25a3179372ef7bd77fe427c650))

## [0.29.2](https://github.com/afonsocraposo/visto/compare/v0.29.1...v0.29.2) (2026-11-26)


### Bug Fixes

* only suggest episodes since the last watched one ([#78](https://github.com/afonsocraposo/visto/issues/78)) ([cd0dffa](https://github.com/afonsocraposo/visto/commit/cd0dffa7c7c52ea6ff6466dbfe548f7e0283712c))

## [0.29.1](https://github.com/afonsocraposo/visto/compare/v0.29.0...v0.29.1) (2026-11-19)


### Bug Fixes

* persist episode artwork for activity feeds ([#76](https://github.com/afonsocraposo/visto/issues/76)) ([acc9b05](https://github.com/afonsocraposo/visto/commit/acc9b05e982c834a28aa88eb4bdf408cf0039018))

## [0.29.0](https://github.com/afonsocraposo/visto/compare/v0.28.1...v0.29.0) (2026-11-19)


### Features

* refresh saved metadata on demand ([#74](https://github.com/afonsocraposo/visto/issues/74)) ([974fecb](https://github.com/afonsocraposo/visto/commit/974fecbb47141e500fc7b5af3399a21d7b01a885))

## [0.28.1](https://github.com/afonsocraposo/visto/compare/v0.28.0...v0.28.1) (2026-11-14)


### Bug Fixes

* keep note editors collapsed until requested ([#72](https://github.com/afonsocraposo/visto/issues/72)) ([8d1e42c](https://github.com/afonsocraposo/visto/commit/8d1e42c771b311d9d2f5382f44ace3398960ace7))

## [0.28.0](https://github.com/afonsocraposo/visto/compare/v0.27.0...v0.28.0) (2026-11-14)


### Features

* add episode scores and private notes ([#70](https://github.com/afonsocraposo/visto/issues/70)) ([53fdf00](https://github.com/afonsocraposo/visto/commit/53fdf00e16122a031f4a12a11eebf542e5148167))

## [0.27.0](https://github.com/afonsocraposo/visto/compare/v0.26.4...v0.27.0) (2026-11-14)


### Features

* add private title notes and cached external ratings ([#68](https://github.com/afonsocraposo/visto/issues/68)) ([bdb0f70](https://github.com/afonsocraposo/visto/commit/bdb0f7039cf96ff8141e91539e367b730827c7ae))

## [0.26.4](https://github.com/afonsocraposo/visto/compare/v0.26.3...v0.26.4) (2026-10-12)


### Bug Fixes

* backfill missing movie posters ([c34bdbe](https://github.com/afonsocraposo/visto/commit/c34bdbe1add80ab5b017d99e645665556c38a1bb))
* use patched Go toolchain ([7af6815](https://github.com/afonsocraposo/visto/commit/7af68157043e713d0b51902b8e57e08be4d13fcb))

## [0.26.3](https://github.com/afonsocraposo/visto/compare/v0.26.2...v0.26.3) (2026-10-08)


### Bug Fixes

* restore scroll position when navigating back ([7864564](https://github.com/afonsocraposo/visto/commit/7864564bf95e66d0b764b5471fb206988bf0b6cf))
* switch to To watch view when clicking Watching tab from Upcoming ([84163b7](https://github.com/afonsocraposo/visto/commit/84163b719b237205d1f0a2cd5cd340c6028667fb))

## [0.26.2](https://github.com/afonsocraposo/visto/compare/v0.26.1...v0.26.2) (2026-10-01)


### Bug Fixes

* confirm show completion in a Mantine modal and refresh episodes after ([b3a320d](https://github.com/afonsocraposo/visto/commit/b3a320d7bfad681bc076c4a867e469d03b02e687))
* refresh show status after marking episodes on the detail page ([51de3c5](https://github.com/afonsocraposo/visto/commit/51de3c527160b5bd6724158e2a288d39ee307296))

## [0.26.1](https://github.com/afonsocraposo/visto/compare/v0.26.0...v0.26.1) (2026-10-01)


### Bug Fixes

* hide lists movies can't be in under the Movies library filter ([c02368e](https://github.com/afonsocraposo/visto/commit/c02368e22c6dde31ebd1541f5a35f98109425030))
* paginate MCP history, episode, and calendar tools ([888db23](https://github.com/afonsocraposo/visto/commit/888db237864a3d378074e981e65304cd958337b8))

## [0.26.0](https://github.com/afonsocraposo/visto/compare/v0.25.0...v0.26.0) (2026-10-01)


### Features

* let administrators refresh a title's metadata from TMDB ([46024b4](https://github.com/afonsocraposo/visto/commit/46024b44fb072b00832b2c52ca2add4b0536924a))


### Bug Fixes

* repair stale season catalogs during refresh ([a4aae17](https://github.com/afonsocraposo/visto/commit/a4aae1715ba7a9d449fe1bac00511f88d8f63467))
* show the whole series cast for TV shows ([6faf48a](https://github.com/afonsocraposo/visto/commit/6faf48acc06c669f2c1272a0ca057710e1bb865c))

## [0.25.0](https://github.com/afonsocraposo/visto/compare/v0.24.0...v0.25.0) (2026-10-01)


### Features

* browse shared profile libraries by status ([0930ac9](https://github.com/afonsocraposo/visto/commit/0930ac95f841b382aa79b230eca20b6f82805c6f))


### Bug Fixes

* don't crash at startup without a TMDB API key ([3ae5f29](https://github.com/afonsocraposo/visto/commit/3ae5f29318113027d0de677a0a9954b1c754967d))
* stop underlining avatar initials on hover ([88624fa](https://github.com/afonsocraposo/visto/commit/88624fa688e78e551a878f369133fb65532334eb))

## [0.24.0](https://github.com/afonsocraposo/visto/compare/v0.23.3...v0.24.0) (2026-10-01)


### Features

* filter Discover by series or movies ([5ff6c72](https://github.com/afonsocraposo/visto/commit/5ff6c7237c890c812459125334f121532f1f2c2e))


### Bug Fixes

* paginate MCP get_library results ([97a80af](https://github.com/afonsocraposo/visto/commit/97a80af182e3ee8eedd73fda4e51f8d56b50e32f))

## [0.23.3](https://github.com/afonsocraposo/visto/compare/v0.23.2...v0.23.3) (2026-10-01)


### Bug Fixes

* preserve empty arrays in discover responses ([6c06e9a](https://github.com/afonsocraposo/visto/commit/6c06e9aad2b58216b4350ad328629d62af7cf52e))

## [0.23.2](https://github.com/afonsocraposo/visto/compare/v0.23.1...v0.23.2) (2026-10-01)


### Bug Fixes

* preserve scroll for in-place route state changes ([e0399bc](https://github.com/afonsocraposo/visto/commit/e0399bc75ee009783b58708946fafa517b53db6a))

## [0.23.1](https://github.com/afonsocraposo/visto/compare/v0.23.0...v0.23.1) (2026-10-01)


### Reverts

* remove outlined show badges from watching ([2d007cd](https://github.com/afonsocraposo/visto/commit/2d007cd3d1efe1b92b880b0180eca8b59fd9a1c1))

## [0.23.0](https://github.com/afonsocraposo/visto/compare/v0.22.2...v0.23.0) (2026-10-01)


### Features

* add outlined show badges to watching ([f0f4766](https://github.com/afonsocraposo/visto/commit/f0f47662957d02d0cd1f0b699010cf3419e5ec2b))


### Bug Fixes

* preserve media metadata on partial upserts ([5cb13a4](https://github.com/afonsocraposo/visto/commit/5cb13a435b142f96bd3a45b8ab023f4c9d3d5dbf))
* use native links for app navigation ([fa05299](https://github.com/afonsocraposo/visto/commit/fa05299332f09e937212474399d3bf0d121f045f))

## [0.22.2](https://github.com/afonsocraposo/visto/compare/v0.22.1...v0.22.2) (2026-10-01)


### Bug Fixes

* avoid duplicate mobile safe area ([3dc6947](https://github.com/afonsocraposo/visto/commit/3dc6947aec62740e4b3b11120c13f7f603d5bb33))

## [0.22.1](https://github.com/afonsocraposo/visto/compare/v0.22.0...v0.22.1) (2026-10-01)


### Bug Fixes

* cap mobile navigation safe area ([c0e82a2](https://github.com/afonsocraposo/visto/commit/c0e82a2748686562f2745c3c61d40f5ea1272faf))

## [0.22.0](https://github.com/afonsocraposo/visto/compare/v0.21.0...v0.22.0) (2026-10-01)


### Features

* polish the settings page ([cf20dfe](https://github.com/afonsocraposo/visto/commit/cf20dfe58ad3888ed9f33f54e41eaaecadc52da7))


### Bug Fixes

* integrate Plex episode matching ([c625e89](https://github.com/afonsocraposo/visto/commit/c625e8979e0bfece3726cc81fa8ac6a203b42782))
* land on Up next when choosing Watching; show-first cards; slimmer nav ([4c3d06d](https://github.com/afonsocraposo/visto/commit/4c3d06d0117290639a4fbcac78e3cc5c8dc20bd1))
* match Plex episodes whose show title carries a year, with fewer TMDB requests ([920db1f](https://github.com/afonsocraposo/visto/commit/920db1f086f792edba1be0e099253acfe2064e10))
* skip Plex episodes with mismatched TMDB IDs ([30c940c](https://github.com/afonsocraposo/visto/commit/30c940caa5a9bd456d52e8832e06fb40b5fe0bd3))

## [0.21.0](https://github.com/afonsocraposo/visto/compare/v0.20.1...v0.21.0) (2026-10-01)


### Features

* episode navigator, compact mobile hero and episode transitions ([9db33b0](https://github.com/afonsocraposo/visto/commit/9db33b071af708dcf4e61383169ce15fe7a9f672))
* faster Discover, simpler Library and consistent Activity ([b3fb7cc](https://github.com/afonsocraposo/visto/commit/b3fb7cc5b3856650b29d06ed112487ac800f210a))
* interaction polish across cards, rating, loading and sign-in ([a015987](https://github.com/afonsocraposo/visto/commit/a01598752b64bd7662e10869ab97a4a2100cf1e6))
* labelled detail actions, Your tracking and clearer season browsing ([bdf3769](https://github.com/afonsocraposo/visto/commit/bdf3769075774dfffcb0732a28e27c8c5714e554))
* make empty Library sections point to Discover ([c4dbde8](https://github.com/afonsocraposo/visto/commit/c4dbde8ccd8cb04da4d51d7b3739fb95ae96e79b))
* make Watching an up-next timeline with recent watches above ([4be751c](https://github.com/afonsocraposo/visto/commit/4be751ca9756a9a906433f621509d0c5d1636a6e))
* rework navigation into Watching, Discover, Activity and Library ([10f92a3](https://github.com/afonsocraposo/visto/commit/10f92a3222462ed019597e0a2c48b514c34be923))


### Bug Fixes

* change a saved title's list only from Your tracking ([2d81dcb](https://github.com/afonsocraposo/visto/commit/2d81dcbc03a595c11e74ee5508b5060caed72168))
* harden semantics, touch targets, errors and narrow layouts ([824dc35](https://github.com/afonsocraposo/visto/commit/824dc356fc0e189857ec4269fe89c6da988458db))

## [0.20.1](https://github.com/afonsocraposo/visto/compare/v0.20.0...v0.20.1) (2026-09-30)


### Bug Fixes

* make the recent watch history part of the watching list ([b85e14d](https://github.com/afonsocraposo/visto/commit/b85e14d38a3e44123a017132d339a812e346fa39))

## [0.20.0](https://github.com/afonsocraposo/visto/compare/v0.19.1...v0.20.0) (2026-09-30)


### Features

* add recent watch history pull-down and episode swipe navigation ([1c48288](https://github.com/afonsocraposo/visto/commit/1c482887880fb129135813a1704db7d6844b232e))

## [0.19.1](https://github.com/afonsocraposo/visto/compare/v0.19.0...v0.19.1) (2026-09-30)


### Bug Fixes

* make detail hero metadata readable ([2145032](https://github.com/afonsocraposo/visto/commit/2145032f42fbe17a7c9645f8c8f1152bf53f39f4))

## [0.19.0](https://github.com/afonsocraposo/visto/compare/v0.18.3...v0.19.0) (2026-09-30)


### Features

* show last watched time on detail pages ([6628bc3](https://github.com/afonsocraposo/visto/commit/6628bc38d86d05e255e3cd12b4c02b69e59a078b))
* show relative air date for upcoming episodes ([58fd094](https://github.com/afonsocraposo/visto/commit/58fd09421a3e84fa00cb7f7ba8cb4c9d51a49dde))
* store Plex event type and raw payload with on-demand viewer ([a2c0aa9](https://github.com/afonsocraposo/visto/commit/a2c0aa9aa3a05806b88af48d53c4dd7d3548912e))

## [0.18.3](https://github.com/afonsocraposo/visto/compare/v0.18.2...v0.18.3) (2026-09-29)


### Bug Fixes

* reconcile TMDB episodes and watch eligibility ([b5061fc](https://github.com/afonsocraposo/visto/commit/b5061fc2fb18fbd65bc4ab5c12658fe973af1842))

## [0.18.2](https://github.com/afonsocraposo/visto/compare/v0.18.1...v0.18.2) (2026-09-29)


### Bug Fixes

* allow concurrent watch actions ([fb90499](https://github.com/afonsocraposo/visto/commit/fb9049985a6063055fff37211e46840e9dfbac6b))

## [0.18.1](https://github.com/afonsocraposo/visto/compare/v0.18.0...v0.18.1) (2026-09-29)


### Bug Fixes

* scope loading indicators to active actions ([502b476](https://github.com/afonsocraposo/visto/commit/502b47656e1130023175150ec176d616c2b60bc1))

## [0.18.0](https://github.com/afonsocraposo/visto/compare/v0.17.0...v0.18.0) (2026-09-29)


### Features

* add dedicated episode detail navigation ([abe2e1b](https://github.com/afonsocraposo/visto/commit/abe2e1be2ea5632081ddd022f8c39b0135a73e90))
* add episode navigation ([2f420d4](https://github.com/afonsocraposo/visto/commit/2f420d43f23c9e338823c2ce91999a94b0c1c9b9))
* add show-wide notification modes ([b8ddfa9](https://github.com/afonsocraposo/visto/commit/b8ddfa981e04ef5ec78f5eb12230c7e8e55045d9))
* show episode badge by show title ([c64c69e](https://github.com/afonsocraposo/visto/commit/c64c69e829058da813f89f3553ff92bb5b77d214))
* show episode number in detail heading ([95f421b](https://github.com/afonsocraposo/visto/commit/95f421b1b5a70e9a94d6faf0e1a15a86f48ef0b8))


### Bug Fixes

* guard episode production code while loading ([8982163](https://github.com/afonsocraposo/visto/commit/89821633f6933d9e558db3d2210c22d9dab226ea))
* improve show notification settings ([12fd0f0](https://github.com/afonsocraposo/visto/commit/12fd0f003b62b0f8de11ca848dde9c8de554ba26))
* preserve episode season and back navigation ([05d7098](https://github.com/afonsocraposo/visto/commit/05d7098be7ccf4e89132cf0db21c062cea1d4e69))
* reduce mobile bottom navigation height ([aa6c6a0](https://github.com/afonsocraposo/visto/commit/aa6c6a009c2411f2872defd0307f40c7db6621bf))

## [0.17.0](https://github.com/afonsocraposo/visto/compare/v0.16.0...v0.17.0) (2026-09-29)


### Features

* add movie release notifications ([1ffb8a8](https://github.com/afonsocraposo/visto/commit/1ffb8a84869c78bb77fea78faf4cfec33503c448))
* clarify season notification controls ([50a74db](https://github.com/afonsocraposo/visto/commit/50a74db09faae30a91a90a3df35f63e95710b64d))


### Bug Fixes

* improve upcoming episode date labels ([e06ba4d](https://github.com/afonsocraposo/visto/commit/e06ba4d3fe3928c8aa5e8234211b6dad9309cf2c))

## [0.16.0](https://github.com/afonsocraposo/visto/compare/v0.15.0...v0.16.0) (2026-09-28)


### Features

* add media type filter and sort to community profile library ([3355aea](https://github.com/afonsocraposo/visto/commit/3355aeaebf1d215c235dc3ba98db6c1d8e3b2045))
* add poster art and overlay the back button on media detail hero ([7b9702b](https://github.com/afonsocraposo/visto/commit/7b9702b568a4f8b2161a6b7be19b2c3b70cd94cf))
* redesign the admin manage-users panel ([0e884f5](https://github.com/afonsocraposo/visto/commit/0e884f5e62a6b1a0976c73cbd020d3e4dd265a1f))
* replace loading spinners with skeleton placeholders ([5441d98](https://github.com/afonsocraposo/visto/commit/5441d98c5b0315ce8d468becfb3e42f23a811d86))
* search expanded library lists ([8228fa2](https://github.com/afonsocraposo/visto/commit/8228fa282bfd2d12b6eadf45ddf74a131983a83b))


### Bug Fixes

* polish media detail hero alignment and mobile actions ([f5da89b](https://github.com/afonsocraposo/visto/commit/f5da89b7d4ea25314fa3a2a8310d246d0f8a8d52))

## [0.15.0](https://github.com/afonsocraposo/visto/compare/v0.14.0...v0.15.0) (2026-09-28)


### Features

* show when an episode was last watched ([7b1ba8d](https://github.com/afonsocraposo/visto/commit/7b1ba8d074eae02bf31b39f45fe843e22e506ed3))


### Bug Fixes

* allow OAuth client redirect origin in consent page CSP form-action ([4942f8a](https://github.com/afonsocraposo/visto/commit/4942f8a0957f33e5d609d16a295810deba6f53d3))
* remove native button chrome from bottom nav on iOS Safari ([b23e2d0](https://github.com/afonsocraposo/visto/commit/b23e2d0343ae9cefbca70714d5fc4ce220ee30cc))
* simplify back-navigation and bound its from param to one hop ([ab5d22a](https://github.com/afonsocraposo/visto/commit/ab5d22a7b9285a92a5f1966a8d292359432b09a2))

## [0.14.0](https://github.com/afonsocraposo/visto/compare/v0.13.0...v0.14.0) (2026-09-28)


### Features

* add undo for bulk episode changes and show completion ([34ac435](https://github.com/afonsocraposo/visto/commit/34ac4358e9b4cd61e53aaf58564c2a5d05da750a))
* improve mobile bottom navigation ([e5c07d9](https://github.com/afonsocraposo/visto/commit/e5c07d9aac17849c77f659a252d1e1ba1cbc015e))
* improve page navigation ([391973f](https://github.com/afonsocraposo/visto/commit/391973f52b0e8a858cd20f7c64ccdbf0aa03e317))
* support admin-managed Plex webhooks ([9dd310c](https://github.com/afonsocraposo/visto/commit/9dd310c746d133d93919c93d11e9def384f48f0e))
* support admin-managed Plex webhooks ([fe69d45](https://github.com/afonsocraposo/visto/commit/fe69d45d34920baf85bced8e22102c2f27a81d0f))
* use icon for activity users action ([bb56150](https://github.com/afonsocraposo/visto/commit/bb56150edbd58f06fc7014d66748f305c18d91d7))


### Bug Fixes

* **feed:** persist selected tab across sessions ([a8b5295](https://github.com/afonsocraposo/visto/commit/a8b529500c3e5e3096e14d99266d020d22100002))
* hide alerts for aired seasons ([690c4ff](https://github.com/afonsocraposo/visto/commit/690c4ffeebb9fd7dbc1b6f8f76e64b71701d7b2e))

## [0.13.0](https://github.com/afonsocraposo/visto/compare/v0.12.0...v0.13.0) (2026-09-28)


### Features

* import Bingers data and backfill metadata ([48ecfae](https://github.com/afonsocraposo/visto/commit/48ecfae9987a20c75b1e8a47b3fe9d6fa4edfd03))


### Bug Fixes

* restore unsaved media details and stabilize CI ([a3ffe7c](https://github.com/afonsocraposo/visto/commit/a3ffe7c2e29cfb5e238a1e7adeef804eceb89937))

## [0.12.0](https://github.com/afonsocraposo/visto/compare/v0.11.2...v0.12.0) (2026-09-27)


### Features

* add instance user profiles ([c18e454](https://github.com/afonsocraposo/visto/commit/c18e45406eae0b7fc64b4bbd27aa4cc21abc3eca))
* notify when a subscribed season is ready ([cf87858](https://github.com/afonsocraposo/visto/commit/cf87858c1f943f6cdb23d5fb8292c3aa410f22db))


### Bug Fixes

* increase debounce value of search ([3aefa25](https://github.com/afonsocraposo/visto/commit/3aefa258d0f41c0b8b30c40890f64ed54941624d))
* keep feed cards compact and disable touch hover ([d2c6ca2](https://github.com/afonsocraposo/visto/commit/d2c6ca24d0a3b9f398a2b64545243bf883b2c2e2))
* prevent mobile input focus zoom ([93c87db](https://github.com/afonsocraposo/visto/commit/93c87dbc913112fe7b23bc6b34872bfe94d1683c))

## [0.11.2](https://github.com/afonsocraposo/visto/compare/v0.11.1...v0.11.2) (2026-09-27)


### Bug Fixes

* include Git hook installer in Docker context ([1f9138b](https://github.com/afonsocraposo/visto/commit/1f9138b6beea83a32e09f8cf772c4f90950b880e))

## [0.11.1](https://github.com/afonsocraposo/visto/compare/v0.11.0...v0.11.1) (2026-09-27)


### Bug Fixes

* make API hook setup work in Docker ([e5e4f99](https://github.com/afonsocraposo/visto/commit/e5e4f99b8c3b516c02ade24fa8e9221ec0f95978))

## [0.11.0](https://github.com/afonsocraposo/visto/compare/v0.10.0...v0.11.0) (2026-09-27)


### ⚠ BREAKING CHANGES

* Library statuses are mutually exclusive. Completed is now a stored status, and API responses no longer expose a separate completion flag.

### Features

* enable activity sharing by default ([9cf37be](https://github.com/afonsocraposo/visto/commit/9cf37bed76a97a942e6169e198bb26ef56d97e3a))
* filter expanded library by media type ([62d3134](https://github.com/afonsocraposo/visto/commit/62d313414cb742a3a0ce47d95c286c82c8370430))
* improve library and PWA experience ([4dfcc48](https://github.com/afonsocraposo/visto/commit/4dfcc48a4ede4d987793cdfb06cc64f02ec1f357))
* refactor media lifecycle statuses ([926f944](https://github.com/afonsocraposo/visto/commit/926f944ff03666c7a8410e956bed2d4cb43b9105))


### Bug Fixes

* preserve discovery search in URL ([3f40265](https://github.com/afonsocraposo/visto/commit/3f402652f85055c0105a380ca41a0c5a587f214a))
* sync generated API documentation ([3011717](https://github.com/afonsocraposo/visto/commit/301171715e7c0b773f59b0b731c71c01da701122))

## [0.10.0](https://github.com/afonsocraposo/visto/compare/v0.9.0...v0.10.0) (2026-09-27)


### Features

* add configurable user data backup scope ([49212bf](https://github.com/afonsocraposo/visto/commit/49212bf64c929a703a7255ff025ba5356c256ddd))
* add cursor pagination and infinite scrolling ([b206172](https://github.com/afonsocraposo/visto/commit/b206172191514b846301ab3b6a358dc4b6452036))
* add Web Push and notification tests ([12a54d7](https://github.com/afonsocraposo/visto/commit/12a54d731c354fe30c21e440776f3fa5320510b7))
* redesign calendar with paginated episodes ([129f479](https://github.com/afonsocraposo/visto/commit/129f47942d9f8c5e4a25c441909ebc8111850428))


### Bug Fixes

* sync generated API types for backup scope ([bba8af7](https://github.com/afonsocraposo/visto/commit/bba8af779cc0c5ac03f0efe80635b43dc6cab3d7))

## [0.9.0](https://github.com/afonsocraposo/visto/compare/v0.8.0...v0.9.0) (2026-09-26)


### Features

* add MCP tool to remove media and history ([3646755](https://github.com/afonsocraposo/visto/commit/36467557a4196179d58362c30c558bd07b81b238))
* show TV series production status on detail page ([b471e90](https://github.com/afonsocraposo/visto/commit/b471e90c02ece7bfee8296e4e954b33b2a67a844))


### Bug Fixes

* mock sorted library requests in browser tests ([5fd91a9](https://github.com/afonsocraposo/visto/commit/5fd91a9d9d0a5e54898cf235771f4da9776c8d5e))
* restore API generation for library sorting ([8012724](https://github.com/afonsocraposo/visto/commit/80127242f9e9c17c4af212f9f9d150664b60c3a7))

## [0.8.0](https://github.com/afonsocraposo/visto/compare/v0.7.0...v0.8.0) (2026-09-26)


### Features

* show full timestamps on relative dates ([#19](https://github.com/afonsocraposo/visto/issues/19)) ([2075ba6](https://github.com/afonsocraposo/visto/commit/2075ba6e7c9a2fe29b701ca6d6355c1077b19bc0))
* sort library media on the backend ([790c7d2](https://github.com/afonsocraposo/visto/commit/790c7d235387c0eb622dd1a57fe15f7e17f66cd1))


### Bug Fixes

* keep watching artwork at a consistent height ([150695f](https://github.com/afonsocraposo/visto/commit/150695f3faba527cc4d7c3d61e94b5281a576444))

## [0.7.0](https://github.com/afonsocraposo/visto/compare/v0.6.0...v0.7.0) (2026-09-26)


### Features

* add admin-configured S3 backups ([d72edb1](https://github.com/afonsocraposo/visto/commit/d72edb174fb96e67cf882c85393ba67025c80548))
* align watching calendar with app design ([a3bf55e](https://github.com/afonsocraposo/visto/commit/a3bf55e1331fd3985a3c6681c371017003dc3cb4))
* improve relative activity timestamps ([175bf1c](https://github.com/afonsocraposo/visto/commit/175bf1c6c79cd97c662a94b4710d9d9723323d37))
* simplify media details and shorten URLs ([1cdc4f6](https://github.com/afonsocraposo/visto/commit/1cdc4f68b40e9b598f8d6f7f0256b70668e9d1ca))


### Bug Fixes

* restore main CI checks ([7eb64ad](https://github.com/afonsocraposo/visto/commit/7eb64adb9e261652a75cb83601c90e8da1a0c7ed))

## [0.6.0](https://github.com/afonsocraposo/visto/compare/v0.5.0...v0.6.0) (2026-09-26)


### Features

* simplify watch controls and add movie history actions ([c0ff91a](https://github.com/afonsocraposo/visto/commit/c0ff91a36fe2602f529b89a699fe51021920c41c))

## [0.5.0](https://github.com/afonsocraposo/visto/compare/v0.4.0...v0.5.0) (2026-09-26)


### Features

* add bulk TV episode progress actions ([36312d7](https://github.com/afonsocraposo/visto/commit/36312d7f77cb3fc693f8b0c1c6737f104b3978cb))
* filter Plex scrobbles by account ([f87d98f](https://github.com/afonsocraposo/visto/commit/f87d98fb97e397022036c4a407f02a5178bad087))
* unify poster grids and open feed media details ([baf724c](https://github.com/afonsocraposo/visto/commit/baf724c3c85edc235a929846038da227c4ac88fc))


### Bug Fixes

* align API contracts and generated client ([116d9c5](https://github.com/afonsocraposo/visto/commit/116d9c5e1a70f12d2345347cb57a118cea8c71a5))
* bound TMDB detail caches ([1894191](https://github.com/afonsocraposo/visto/commit/1894191da7b0e0cd9086aec1de540fc435897079))
* handle session errors and limit API requests ([d29729b](https://github.com/afonsocraposo/visto/commit/d29729b4a61aba1114739f14b557adf6f4858b6f))

## [0.4.0](https://github.com/afonsocraposo/visto/compare/v0.3.2...v0.4.0) (2026-09-25)


### Features

* improve media tracking actions and undo feedback ([dcaf986](https://github.com/afonsocraposo/visto/commit/dcaf986659ec4810d1e37701e2dda5570f086e6b))


### Bug Fixes

* accept Plex webhook payload file parts ([5be2d7a](https://github.com/afonsocraposo/visto/commit/5be2d7a6b96971aaeb88a1e7782c065cdc7f73fa))

## [0.3.2](https://github.com/afonsocraposo/visto/compare/v0.3.1...v0.3.2) (2026-09-25)


### Bug Fixes

* correct MCP action discovery metadata ([4674e42](https://github.com/afonsocraposo/visto/commit/4674e42862f832bb5ab90e757cc0648a0bb35609))

## [0.3.1](https://github.com/afonsocraposo/visto/compare/v0.3.0...v0.3.1) (2026-09-25)


### Bug Fixes

* resolve release version in Vite config ([a3231d3](https://github.com/afonsocraposo/visto/commit/a3231d35b09be2fdba522c2b261898e7836a63b2))

## [0.3.0](https://github.com/afonsocraposo/visto/compare/v0.2.0...v0.3.0) (2026-09-25)


### Features

* show app version in settings ([54558df](https://github.com/afonsocraposo/visto/commit/54558df96a60b3b826f990fc2d3fe7f052190ae2))


### Bug Fixes

* reuse sessions for oauth authorization ([4378bd0](https://github.com/afonsocraposo/visto/commit/4378bd0ba892a2e13fe910ab709dd615e23f285c))

## [0.2.0](https://github.com/afonsocraposo/visto/compare/v0.1.0...v0.2.0) (2026-09-25)


### Features

* add HTTP request logging ([41855aa](https://github.com/afonsocraposo/visto/commit/41855aa6caa60813d63076cefb9f42a0d5d4b94e))


### Bug Fixes

* support HTTPS behind optional trusted proxy ([54a0741](https://github.com/afonsocraposo/visto/commit/54a0741a3acd7ee5a2947f7cc8c7e0c44301e54d))
