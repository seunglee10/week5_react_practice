// Step 2: Root state + setState + re-render
// 규칙: 상태는 루트(App)에서만 들고, 자식은 props만 받는다.

const root = document.getElementById("root");

let renderCount = 0;

// 루트 상태
let state = {
  count: 0,
  todos: ["Component 이해", "State 이해"],
  newTodoText: "",
};

// 상태 변경 함수
// 데이터를 변경하고 render()을 호출해서 화면 갱신을 같이 함.
function setState(patch) {
  const partial = typeof patch === "function" ? patch(state) : patch;
  state = { ...state, ...partial };
  render();
}

function Header(props) {
  return `
    <section class="card">
      <h2>${props.title}</h2>
      <p class="muted">count: ${props.count}</p>
      <p class="muted">렌더 횟수: ${props.renderCount}</p>
    </section>
  `;
}

function CounterPanel(props) {
  return `
    <section class="card">
      <h3>Counter</h3>
      <div class="row">
        <button data-action="decrease">-1</button>
        <button data-action="increase">+1</button>
        <button class="secondary" data-action="reset">reset</button>
      </div>
      <p class="muted">현재 값: ${props.count}</p>
    </section>
  `;
}

function TodoPanel(props) {
  const items = props.todos.map((todo) => `<li>${todo}</li>`).join("");
  return `
    <section class="card">
      <h3>Todo</h3>
      <div class="row">
        <input
          id="todo-input"
          type="text"
          value="${props.inputValue}"
          placeholder="할 일을 입력하세요"
        />
        <button data-action="add-todo">추가</button>
      </div>
      <ul>${items}</ul>
    </section>
  `;
}

function App(props) {
  return `
    ${Header({
      title: "Root State Demo",
      count: props.count,
      renderCount: props.renderCount,
    })}
    ${CounterPanel({ count: props.count })}
    ${TodoPanel({ todos: props.todos, inputValue: props.newTodoText })}
  `;
}

// 2.
function bindEvents() {
  const buttons = root.querySelectorAll("button[data-action]");
  buttons.forEach((button) => {
    // 좋아요 +1 버튼 클릭하면 클릭 콜백 실행
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      //  increase 인지 확인
      //  setState((prev) => ({ count: prev.count + 1 }) 호출 -> 17번째줄 setState로 감
      // patch 함수 실행해서 {count: 이전+1} 계산
      // state에 저장해서 상태 실제 변경 -> 20번째 줄에서  render()호출하니까 118번째 줄 render로 감
      if (action === "increase") {
        setState((prev) => ({ count: prev.count + 1 }));
      }
      if (action === "decrease") {
        setState((prev) => ({ count: prev.count - 1 }));
      }
      if (action === "reset") {
        setState({ count: 0 });
      }
      if (action === "add-todo") {
        const text = state.newTodoText.trim();
        if (!text) {
          return;
        }
        setState((prev) => ({
          todos: [...prev.todos, text],
          newTodoText: "",
        }));
      }
    });
  });

  const input = root.querySelector("#todo-input");
  input.addEventListener("input", (event) => {
    setState({ newTodoText: event.target.value });
  });
}

// 1. 화면이 처음 그려질 때 render()실행
function render() {
  renderCount += 1;
  // App(...)를 실행해서 현재 state.count를 포함한 최신 값으로 HTML 문자열을 다시 만들고 그 결과 문자열을 root.innerHTML에 넣어서 화면 내용을 통째로 교체
  root.innerHTML = App({ ...state, renderCount });
  // 버튼에 클릭 이벤트 연결 -> 79번째 줄 bindEvents로 이동
  bindEvents();
}

render();
