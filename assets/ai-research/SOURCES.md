# 자료 출처와 사용 범위

Dokkaebi Lab / AI Research / 2026-12-30

## 01 인용 선택

- LG CNS, [KorQuAD 1.0](https://korquad.github.io/category/1.0_KOR.html), [개발 세트](https://korquad.github.io/dataset/KorQuAD_v1.0_dev.json).
- 2026-12-27의 첫 블라인드 시험과 후속 보호 규칙 시험에서 짧은 인용, 128토큰 조건을 추출했다. 첫 시험은 108묶음 × 5방법, 후속은 156묶음 × 4방법이다.
- 자체 구성한 묶음과 평가 방식이다. KorQuAD 공식 점수와 직접 비교할 수 없다.

## 02 수치 교정

- [KLUE MRC v1.1](https://github.com/KLUE-benchmark/KLUE/tree/main/klue_benchmark/klue-mrc-v1.1) 학습판과 [자료 설명](https://github.com/KLUE-benchmark/KLUE/wiki/KLUE-MRC-dataset-description). 신규 수치 시험에 사용했으며 기존 회귀 평가는 여러 조건을 누적한 별도 기록이다.
- [deepset XLM-R 독해 모델](https://huggingface.co/deepset/xlm-roberta-base-squad2-distilled), [ONNX 배포판 고정 버전](https://huggingface.co/onnx-community/xlm-roberta-base-squad2-distilled-ONNX/tree/484112fae76dde6ad01b640192d559cbc2d488e1). 추가 학습 없이 CPU에서 실행했다. 원 실험 환경은 Python 3.12, ONNX Runtime 1.22.1, tokenizers 0.21.4였다.
- 2026-12-30의 기존 방식과 결합 교정 규칙 판정을 짝지었다. 집중 교정 대상은 기존 평가 번호로 연결했다. 사전학습 자료 노출 여부는 확인하지 못했다.

## 제공 범위

두 CSV는 자체 실험에서 산출한 판정, 조건, 평가 번호와 인용 토큰 수만 포함한다. 질문, 원문, 정답 문자열, 모델 가중치는 포함하지 않는다. 원자료와 모델은 각 제공처의 사용 조건을 확인해야 한다.

검산 코드는 공개용 표의 집계를 재계산한다. 실험 입력 생성, 모델 재실행, 개별 정답의 독립 재채점에는 추가 자료가 필요하다.

별도의 재배포 라이선스는 지정하지 않았다. 인용 시 Dokkaebi Lab, 연구 제목, 기준일과 사용한 판본을 함께 표시하기를 권장한다.

[연구 목록](README.md)