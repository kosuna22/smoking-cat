// a ~ z 문구 — 아래 값만 수정하면 됩니다.
const phrases = {
    a: "승리를 양보하는 친절한 마음을 배우면 지더라도 분하지 않을 것이다",
    b: "연애란 결정적인 결점을 서로 보여주는 것이다",
    c: "행복한 사람에게 행복이 모인다 꽃에 모이는 나비처럼...",
    d: "어두운 곳에서는 밝은 곳이 잘 보이지만 밝은 곳에서는 어두운 곳이 잘 보이지 않는다",
    e: "너에겐 너만의 길이 있다",
    f: "아는 척하는 어린아이도 어른이 되면 모르는 척을 한다",
    g: "습관이란 벗겨지지 않는 속옷이다",
    h: "걱정을 해서 걱정이 없어지면 걱정이 없겠네",
    i: "빛보다 빠른 유일한 것은 사람의 소문이다",
    j: "지는 해도 어딘가에선 뜨는 해",
    k: "사람이 짊어지고 있는 것은 등만 봐서는 모른다",
    l: "지고 싶지 않다면 이길 때까지 계속하면 된다",
    m: "새로움이란 이별의 시작이다",
    n: "작은 일을 하지 못하는 사람은 큰일도 하지 못한다",
    o: "<이건 비밀인데...>라고 말하는 순간 이미 비밀이 아니다",
    p: "공덕을 쌓는다고 행운이 찾아오진 않지만 그렇다고 손해 보는 일은 아니다",
    q: "돈은 꺼내는 순간 없어지기 마련이다",
    r: "너무너무 말하고 싶은 일이라면 오히려 내일 말하는 편이 좋다",
    s: "사람은 불가능에서 가능을 배우는 생물이다",
    t: "질문은 공격하는 것이 아니다",
    u: "길이 없는 곳도 지나가면 길이 된다",
    v: "늦잠 잤을 때 만큼은 눈이 잘 떠진다",
    w: "<내일 할 거야>라고 내일도 말한다",
    x: "숟가락이 가장 빛날 때는 식사 직전이다",
    y: "지우개는 다 쓰기 전에 사라진다",
    z: "정말로 중요한 일은 급하지 않다",
};

const caption = document.querySelector(".gif-caption");
const gifFrame = document.querySelector(".gif-frame");
const phraseKeys = Object.keys(phrases);

function pickRandomPhrase() {
    const key = phraseKeys[Math.floor(Math.random() * phraseKeys.length)];
    return phrases[key];
}

function reserveCaptionHeight() {
    const width = gifFrame.offsetWidth;
    if (!width) return;

    const probe = document.createElement("p");
    probe.className = "gif-caption";
    probe.setAttribute("aria-hidden", "true");
    Object.assign(probe.style, {
        position: "absolute",
        visibility: "hidden",
        pointerEvents: "none",
        width: `${width}px`,
    });
    document.body.appendChild(probe);

    let maxHeight = 0;
    for (const key of phraseKeys) {
        probe.textContent = phrases[key];
        maxHeight = Math.max(maxHeight, probe.offsetHeight);
    }

    caption.style.minHeight = `${maxHeight}px`;
    probe.remove();
}

function showCaption() {
    caption.classList.remove("is-visible");
    caption.textContent = pickRandomPhrase();

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            caption.classList.add("is-visible");
        });
    });
}

function initCaption() {
    reserveCaptionHeight();
    showCaption();
}

window.addEventListener("pageshow", initCaption);
window.addEventListener("resize", reserveCaptionHeight);
