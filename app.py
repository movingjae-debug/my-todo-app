import pandas as pd
import streamlit as st

st.set_page_config(page_title="카페 피드백 리스크 대시보드", layout="wide")

st.title("☕ 카페 피드백 리스크 관리 대시보드")

uploaded_file = st.file_uploader("피드백 CSV 파일을 업로드하세요", type=["csv"])

if uploaded_file is None:
    st.info("⬆️ 분석할 피드백 CSV 파일을 업로드하면 대시보드가 표시됩니다.")
    st.stop()

df = pd.read_csv(uploaded_file, encoding="utf-8")

# 1. 상단 요약 (KPI)
total_count = len(df)
negative_count = (df["감정"] == "부정").sum()

col1, col2 = st.columns(2)
col1.metric("전체 피드백 개수", f"{total_count} 건")
col2.metric("부정 피드백 개수", f"{negative_count} 건")

st.divider()

# 2. 피드백 분포 (Chart)
st.subheader("📊 피드백 유형 분포")
type_counts = df["유형"].value_counts()
st.bar_chart(type_counts)

st.divider()

# 3. 1순위: 외부 공개 위험 (즉각 대응 필요)
st.subheader("🚨 1순위. 외부 공개 위험 (즉각 대응 필요)")

public_risk_df = df[(df["경로"] == "앱리뷰") & (df["감정"] == "부정")]

if len(public_risk_df) > 0:
    st.error(f"⚠️ 앱리뷰에 공개된 부정 피드백이 {len(public_risk_df)}건 있습니다! 브랜드 평판에 즉각적인 영향을 줄 수 있으니 최우선으로 확인하세요.")
    st.dataframe(public_risk_df, use_container_width=True)
else:
    st.success("현재 앱리뷰에 공개된 부정 피드백이 없습니다.")

st.divider()

# 4. 2순위: 개별 고객 케어 (순차 대응)
st.subheader("📋 2순위. 개별 고객 케어 (순차 대응)")

individual_care_df = df[(df["경로"] != "앱리뷰") & (df["감정"] == "부정")]

if len(individual_care_df) > 0:
    st.info(f"설문/DM/전화 등 비공개 경로의 부정 피드백 {len(individual_care_df)}건입니다. 순차적으로 개별 대응해 주세요.")
    st.dataframe(individual_care_df, use_container_width=True)
else:
    st.success("현재 비공개 경로의 부정 피드백이 없습니다.")
