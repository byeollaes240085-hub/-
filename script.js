const skinData = {

    "지성+깨끗한": {
        ingredient: "나이아신아마이드",
        ingredientReason: "과도한 피지 분비를 조절하고 피부결을 개선하여 건강한 피부 상태를 유지하는 데 도움을 줄 수 있습니다.",
        avoid: "코코넛오일",
        avoidReason: "피부 타입에 따라 모공을 막아 피지 축적과 트러블을 유발할 가능성이 있습니다.",
        cosmetic: "아누아 나이아신아마이드 10% + TXA 4% 세럼",
        food: "녹차, 블루베리, 토마토, 샐러드",
        foodReason: "녹차의 카테킨과 과일·채소의 항산화 성분은 피지의 산화를 줄여 피부를 건강하게 유지하는 데 도움을 줍니다.",
        biology: "피지선 세포의 활성이 다소 높아 피지 분비가 많은 편이지만, 각질세포의 턴오버와 피부 항상성이 정상적으로 유지되고 있습니다."
    },

    "건성+깨끗한": {
        ingredient: "세라마이드 NP",
        ingredientReason: "피부 장벽을 강화하고 수분 손실을 줄여 촉촉한 피부 상태를 유지하는 데 도움을 줄 수 있습니다.",
        avoid: "변성알코올(Alcohol Denat.)",
        avoidReason: "피부의 수분을 빼앗아 건조함과 피부 자극을 유발할 수 있습니다.",
        cosmetic: "에스트라 아토베리어365 크림",
        food: "연어, 달걀, 그릭요거트, 아보카도",
        foodReason: "단백질과 불포화지방산은 피부 장벽을 유지하는 데 도움을 줍니다.",
        biology: "피지선 세포의 피지 분비는 적지만, 피부 장벽과 각질세포가 안정적으로 유지되어 건강한 피부 상태를 보이고 있습니다."
    },

    "지성+여드름피부": {
        ingredient: "살리실산(BHA)",
        ingredientReason: "모공 속 피지와 각질을 제거하여 여드름 발생 환경 개선에 도움을 줄 수 있습니다.",
        avoid: "코코아버터",
        avoidReason: "피부 타입에 따라 모공을 막아 여드름을 악화시킬 가능성이 있습니다.",
        cosmetic: "코스알엑스 BHA 블랙헤드 파워 리퀴드",
        food: "삶은 닭가슴살, 브로콜리, 현미밥",
        foodReason: "삶거나 찌는 조리법은 염증 유발 물질 생성을 줄이고 단백질과 식이섬유 섭취에 도움이 됩니다.",
        biology: "피지선 세포의 과도한 피지 분비와 각질세포의 축적으로 모공이 막힌 상태입니다. 면역세포의 염증 반응이 활성화되어 여드름이 발생할 수 있습니다."
    },

    "건성+여드름피부": {
        ingredient: "병풀추출물(CICA)",
        ingredientReason: "자극받은 피부를 진정시키고 피부 장벽 회복을 도와 민감한 여드름성 피부 관리에 도움을 줄 수 있습니다.",
        avoid: "변성알코올(Alcohol Denat.)",
        avoidReason: "피부 장벽을 약화시키고 건조함을 유발하여 피부 자극을 증가시킬 수 있습니다.",
        cosmetic: "닥터지 레드 블레미쉬 수딩 크림",
        food: "연어, 두부, 고구마, 그릭요거트",
        foodReason: "연어의 오메가3와 두부의 단백질은 피부 장벽 강화와 염증 완화에 도움을 줍니다.",
        biology: "피부 장벽이 약해진 상태에서 모공이 막혀 염증 반응이 발생한 상태입니다. 피부가 건조해도 여드름은 발생할 수 있습니다."
    },

    "지성+모공피부": {
        ingredient: "LHA",
        ingredientReason: "저자극으로 각질과 모공 속 노폐물을 관리하여 모공 막힘을 예방하는 데 도움을 줄 수 있습니다.",
        avoid: "코코넛오일",
        avoidReason: "피부 타입에 따라 모공을 막아 블랙헤드와 피지 축적을 유발할 가능성이 있습니다.",
        cosmetic: "라로슈포제 에빠끌라 듀오+M",
        food: "블루베리, 딸기, 키위, 녹차",
        foodReason: "안토시아닌과 비타민 C는 피부 탄력 유지에 도움을 줍니다.",
        biology: "피지선 세포의 활성이 증가하여 피지 분비가 많고, 피지와 각질이 모공에 축적되어 모공이 넓어 보이는 상태입니다."
    },

    "건성+모공피부": {
        ingredient: "세라마이드 NP",
        ingredientReason: "피부 장벽을 강화하여 수분 손실을 줄이고 건강한 피부 환경을 유지하는 데 도움을 줍니다.",
        avoid: "변성알코올(Alcohol Denat.)",
        avoidReason: "피부를 건조하게 만들어 모공이 더욱 도드라져 보일 수 있습니다.",
        cosmetic: "에스트라 아토베리어365 크림",
        food: "연어, 견과류, 오렌지, 그릭요거트",
        foodReason: "단백질과 비타민 C는 콜라겐 생성과 피부 보습에 도움을 줍니다.",
        biology: "피지 분비는 적지만 피부 탄력 저하와 피부 장벽의 변화로 모공이 도드라져 보이는 상태입니다."
    },

    "지성+여드름,모공피부": {
        ingredient: "살리실산(BHA)",
        ingredientReason: "모공 속 피지와 각질을 제거하여 여드름과 블랙헤드 관리에 효과적으로 도움을 줄 수 있습니다.",
        avoid: "코코넛오일",
        avoidReason: "피부 타입에 따라 모공을 막아 여드름과 블랙헤드를 악화시킬 가능성이 있습니다.",
        cosmetic: "코스알엑스 BHA 블랙헤드 파워 리퀴드",
        food: "삶은 닭가슴살, 블루베리, 브로콜리, 녹차",
        foodReason: "저지방 단백질과 항산화 성분이 풍부한 식품은 피지 산화와 피부 염증을 줄이는 데 도움을 줍니다.",
        biology: "과도한 피지 분비와 각질세포의 축적으로 모공이 확장되고 막힌 상태입니다. 면역세포의 염증 반응이 함께 일어나 여드름이 발생하기 쉬운 피부입니다."
    },

    "건성+여드름,모공피부": {
        ingredient: "병풀추출물(CICA)",
        ingredientReason: "피부를 진정시키고 손상된 피부 장벽 회복을 도와 민감한 피부 관리에 도움을 줄 수 있습니다.",
        avoid: "변성알코올(Alcohol Denat.)",
        avoidReason: "피부 자극과 건조를 유발하여 피부 장벽을 약화시킬 수 있습니다.",
        cosmetic: "닥터지 레드 블레미쉬 수딩 크림",
        food: "연어, 그릭요거트, 블루베리, 아보카도",
        foodReason: "단백질, 오메가3, 항산화 성분을 함께 섭취하면 피부 장벽과 탄력을 유지하는 데 도움이 됩니다.",
        biology: "피부 장벽이 약해진 상태에서 모공이 막혀 여드름과 모공 문제가 함께 나타난 상태입니다. 피부 장벽 손상으로 염증이 오래 지속될 수 있습니다."
    }

};
const analyzeBtn = document.getElementById("analyzeBtn");

analyzeBtn.addEventListener("click", function () {

    // 피부 밝기
    const skinTone = document.querySelector('input[name="skinTone"]:checked');

    if (!skinTone) {
        alert("피부 밝기를 선택해주세요!");
        return;
    }

    // 유분값
    let oil = Number(document.getElementById("oil").value);

    if (!oil) {
        alert("유분 측정값을 입력해주세요!");
        return;
    }
    
    // 피부 밝기에 따른 유분값 보정
    if (skinTone.value === "bright") {
    oil = oil - 30;
    } else {
    oil = oil + 10;
    }

    // Roboflow 결과
    const foreheadAcne = document.querySelector('input[name="foreheadAcne"]:checked');
    const foreheadPore = document.querySelector('input[name="foreheadPore"]:checked');

    const leftAcne = document.querySelector('input[name="leftAcne"]:checked');
    const leftPore = document.querySelector('input[name="leftPore"]:checked');

    const rightAcne = document.querySelector('input[name="rightAcne"]:checked');
    const rightPore = document.querySelector('input[name="rightPore"]:checked');

    // 하나라도 선택 안 했으면
    if (
        !foreheadAcne || !foreheadPore ||
        !leftAcne || !leftPore ||
        !rightAcne || !rightPore
    ) {
        alert("모든 Roboflow 분석 결과를 선택해주세요!");
        return;
    }

    // -------------------- 유분 타입 판별 --------------------

    let oilType = "";

    if (oil >= 525) {
        oilType = "지성";
    } else {
        oilType = "건성";
    }

    // -------------------- 부위별 피부 상태 --------------------

    function getAreaState(acne, pore) {

        if (acne.value === "yes" && pore.value === "yes") {
            return "여드름·모공 피부";
        }

        if (acne.value === "yes") {
            return "여드름 피부";
        }

        if (pore.value === "yes") {
            return "모공 피부";
        }

        return "깨끗한 피부";
    }

    const foreheadState = getAreaState(foreheadAcne, foreheadPore);
    const leftState = getAreaState(leftAcne, leftPore);
    const rightState = getAreaState(rightAcne, rightPore);

    // -------------------- 얼굴 전체 상태 --------------------

    function getSkinType(acne, pore) {

    if (acne.value === "yes" && pore.value === "yes") {
        return oilType + "+여드름,모공피부";
    }

    if (acne.value === "yes") {
        return oilType + "+여드름피부";
    }

    if (pore.value === "yes") {
        return oilType + "+모공피부";
    }

    return oilType + "+깨끗한";
}

const foreheadData = skinData[getSkinType(foreheadAcne, foreheadPore)];
const leftData = skinData[getSkinType(leftAcne, leftPore)];
const rightData = skinData[getSkinType(rightAcne, rightPore)];

    // 결과창
    const result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
    <h2>📊 AI 피부 분석 결과</h2>

    <p><b>피부 밝기 :</b> ${skinTone.value === "bright" ? "밝은 피부" : "어두운 피부"}</p>

    <p><b>유분 측정값(보정 후) :</b> ${oil}</p>

    <p><b>유분 타입 :</b> ${oilType}</p>

    <hr>

    <h2>🤖 이마 분석 결과</h2>

    <p><b>피부 타입 :</b> ${getSkinType(foreheadAcne, foreheadPore)}</p>

    <p><b>추천 성분 :</b> ${foreheadData.ingredient}</p>

    <p><b>이유 :</b> ${foreheadData.ingredientReason}</p>

    <p><b>피해야 할 성분 :</b> ${foreheadData.avoid}</p>

    <p><b>이유 :</b> ${foreheadData.avoidReason}</p>

    <p><b>대표 화장품 :</b> ${foreheadData.cosmetic}</p>

    <p><b>추천 음식 :</b> ${foreheadData.food}</p>

    <p><b>이유 :</b> ${foreheadData.foodReason}</p>

    <p><b>세포 생물학적 분석 :</b> ${foreheadData.biology}</p>

    <hr>

    <h2>🤖 왼쪽 볼 분석 결과</h2>

    <p><b>피부 타입 :</b> ${getSkinType(leftAcne, leftPore)}</p>

    <p><b>추천 성분 :</b> ${leftData.ingredient}</p>

    <p><b>이유 :</b> ${leftData.ingredientReason}</p>

    <p><b>피해야 할 성분 :</b> ${leftData.avoid}</p>

    <p><b>이유 :</b> ${leftData.avoidReason}</p>

    <p><b>대표 화장품 :</b> ${leftData.cosmetic}</p>

    <p><b>추천 음식 :</b> ${leftData.food}</p>

    <p><b>이유 :</b> ${leftData.foodReason}</p>

    <p><b>세포 생물학적 분석 :</b> ${leftData.biology}</p>

    <hr>

    <h2>🤖 오른쪽 볼 분석 결과</h2>

    <p><b>피부 타입 :</b> ${getSkinType(rightAcne, rightPore)}</p>

    <p><b>추천 성분 :</b> ${rightData.ingredient}</p>

    <p><b>이유 :</b> ${rightData.ingredientReason}</p>

    <p><b>피해야 할 성분 :</b> ${rightData.avoid}</p>

    <p><b>이유 :</b> ${rightData.avoidReason}</p>

    <p><b>대표 화장품 :</b> ${rightData.cosmetic}</p>

    <p><b>추천 음식 :</b> ${rightData.food}</p>

    <p><b>이유 :</b> ${rightData.foodReason}</p>

    <p><b>세포 생물학적 분석 :</b> ${rightData.biology}</p>

    `;
    
    });