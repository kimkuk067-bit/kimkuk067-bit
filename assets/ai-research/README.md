# Dokkaebi Lab / AI Research

**AI가 답변을 개선하는 과정에서 무엇을 잃을까?**

한국어 질의응답에서 인용을 줄이거나 숫자를 교정할 때, 개선 전후의 같은 사례를 짝지어 비교했다. 두 실험 모두 기존에 맞았던 사례를 얼마나 지키는지 따로 측정했다.

*Two controlled studies of Korean question answering. Paired outcomes show where shorter citations lose evidence and where numerical corrections introduce new errors.*

| 연구 | 얻은 효과 | 놓친 사례 | 적용 판단 |
| --- | --- | --- | --- |
| [01 인용을 줄이면 필수 근거가 남을까?](studies/01-citations/README.md) | 공통 성공 89묶음의 인용 토큰 7.02% 감소 | 기존 성공 90묶음 중 1묶음에서 근거 누락 | 근거 손실을 허용하지 않는 업무의 일괄 축소 보류 |
| [02 수치 교정은 맞았던 답도 지킬까?](studies/02-corrections/README.md) | 신규 304회 중 16회 정답 회복 | 기존 정답 150회 중 1회가 오답으로 변경 | 교정 규칙 미채택 |

## 직접 확인하기

각 연구의 결과 CSV에서 첫 번째 실험의 `B032`와 두 번째 실험의 `4453`을 찾아보면 개별 실패가 전체 수치에 어떻게 반영되는지 볼 수 있다.

저장소를 내려받아 `assets/ai-research` 폴더에서 Node.js 18 이상으로 다음 명령을 실행한다. 추가 패키지, 네트워크, API 키가 필요 없다.

```sh
node verify.mjs
```

[검산 코드](verify.mjs)는 CSV 5,882행을 읽어 방법별 성공 수, 같은 항목의 토큰 합계, 교정 전후의 회복 및 손실을 다시 계산한다. 집계값이 일치하면 `PASS | recorded outcomes only`가 표시된다. 원문 채점과 모델 추론은 포함하지 않는다.

## 자료 범위

2026-12-30 기준 연구 기록을 정리한 첫 판이다. 각 연구는 별도 표본을 사용했다. 여러 조건에서 같은 문항을 반복 평가했으므로 CSV 행 수는 독립 문항 수와 다르다.

[출처와 사용 조건](SOURCES.md) / [Dokkaebi Lab](https://github.com/kimkuk067-bit) / [서비스 개발 포트폴리오](https://github.com/kimkuk067-bit/ai-portfolio)