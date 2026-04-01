// Step 1: Component + Props only
// 아직 state/hooks는 사용하지 않는다.

const root = document.getElementById("root");
const changePropsButton = document.getElementById("change-props-btn");

// 1) 함수형 컴포넌트: 입력(props) -> 출력(HTML 문자열)
function Header(props) {
  return `
    <header class="card">
      <h2>${props.title}</h2>
      <p class="muted">팀: ${props.teamName}</p>
    </header>
  `;
}

function TodoList(props) {
  const listItems = props.items.map((item) => `<li>${item}</li>`).join("");
  return `
    <section class="card">
      <h3>${props.label}</h3>
      <ul>${listItems}</ul>
    </section>
  `;
}

function Footer(props) {
  return `
    <footer class="card">
      <p>현재 주차: ${props.week}</p>
      <p class="muted">여기까지는 props 기반 UI</p>
    </footer>
  `;
}

// App도 함수형 컴포넌트다.
function App(props) {
  return `
    ${Header({ title: props.title, teamName: props.teamName })}
    ${TodoList({ label: props.listLabel, items: props.items })}
    ${Footer({ week: props.week })}
  `;
}

let currentProps = {
  title: "수요 코딩회 학습",
  teamName: "Team Alpha",
  listLabel: "오늘 할 일",
  items: ["컴포넌트 이해", "props 전달 연습", "출력 확인"],
  week: 6,
};

function render() {
  root.innerHTML = App(currentProps);
}

changePropsButton.addEventListener("click", () => {
  currentProps = {
    title: "props가 바뀌면 UI도 바뀐다",
    teamName: "Team Beta",
    listLabel: "변경된 목록",
    items: ["state 학습 준비", "hooks 학습 준비", "Step 2 진행"],
    week: 6,
  };
  render();
});

render();
