# Morrow Notes

JSONPlaceholder를 데이터 소스로 사용하는 반응형 에디토리얼 블로그입니다.

## 포함된 화면

- 전체 포스트: `GET /posts`
- 포스트 상세와 댓글: `GET /posts/:id`, `GET /posts/:id/comments`
- 포스트 작성과 성공 모달: `POST /posts`
- 전체 유저와 유저별 포스트: `GET /users`, `GET /users/:id`, `GET /users/:id/posts`
- 404, 로딩, 오류 상태와 반응형 네비게이션

## 실행

PowerShell의 실행 정책과 무관하게 `npm.cmd`를 사용합니다.

```powershell
npm.cmd install
npm.cmd run build
npm.cmd start
```

미리보기 주소는 `http://127.0.0.1:4173`입니다.

## 확인

```powershell
npm.cmd test
```

> JSONPlaceholder의 `POST`는 성공 응답을 반환하지만 실제 서버 데이터는 영구 저장하지 않습니다.
