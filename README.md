# my-arcade 🎮

Claude Code와 함께 HTML·CSS·JavaScript를 배우며 만든 **게임과 3D 작품 모음**입니다.
설치할 것 없이 브라우저만 있으면 바로 열어 볼 수 있어요.

## 시작하기

1. 이 저장소를 내려받거나 `git clone https://github.com/soojincho5/my-arcade.git`
2. 폴더 안의 `index.html`을 브라우저로 열기
3. 포트폴리오 페이지에서 작품 카드를 눌러 체험하기

> 3D 작품은 Three.js를 인터넷(CDN)에서 불러오므로 인터넷 연결이 필요해요.

## 대표 작품

| 작품 | 파일 | 조작법 |
| --- | --- | --- |
| 🎮 **벽돌깨기**: 레벨이 오를수록 빨라지고 최고 점수가 저장되는 2D 게임 | `my_arcade/game.html` | ← → / 마우스로 패들 이동, 스페이스로 발사, P 일시정지 |
| 🏠 **우리 집 3D 투어**: 집 구조를 3D로 옮긴 인터랙티브 모형 | `3D 실습/home-3d.html` | 드래그로 회전, 휠로 확대, 바닥 클릭으로 방 이동 |
| 🌲 **숲속 마을 보석 찾기**: 보석과 열쇠를 모으는 3인칭 3D 미니 RPG | `my_arcade/world.html` | WASD / 방향키로 이동, Shift로 달리기, 드래그로 시점 변경 |

## 그 밖의 연습 작품

- `my_arcade/snake.html`: 스네이크 게임 (방향키 이동, 스페이스바 일시정지)
- `3D 실습/index.html`: 동네 공원 산책 (3D 연습)
- `3D 실습/world.html`: 숲속 마을 1단계 (기본 구조)
- `크리스마스카드/xmas.html`: 크리스마스 카드
- `first_test/`: 처음 만든 인사 페이지와 자기소개 페이지

## 폴더 구조

```
my-arcade/
├── index.html        포트폴리오 메인 페이지 (소개 · 작품 · 방명록)
├── style.css         index.html 전용 스타일
├── script.js         방명록 기능 (글은 브라우저 localStorage에 저장)
├── site.css          모든 페이지가 함께 쓰는 상단 메뉴·색상
├── my_arcade/        2D·3D 게임 (벽돌깨기, 스네이크, 숲속 마을) + 개발 노트
├── 3D 실습/          Three.js 3D 작품
├── 크리스마스카드/   크리스마스 카드
└── first_test/       첫 연습 페이지
```

## 사용한 기술

- HTML · CSS · JavaScript
- Canvas 2D (벽돌깨기, 스네이크)
- [Three.js](https://threejs.org/) r160 (3D 작품)
- localStorage (최고 점수, 방명록 저장)
