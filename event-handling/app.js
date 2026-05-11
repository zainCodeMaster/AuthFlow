// ============================================================
// JavaScript / DOM Event Handling — Complete Examples
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  // ── Helpers ──
  function setOutput(id, text) {
    document.getElementById(id).textContent = text;
  }

  // Dynamic year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // ────────────────────────────────────────────────────────────
  // 1. Click Event
  // ────────────────────────────────────────────────────────────
  var clickCount = 0;
  document.getElementById("click-btn").addEventListener("click", function () {
    clickCount++;
    setOutput("click-output", "Button clicked " + clickCount + " time(s).");
  });

  // ────────────────────────────────────────────────────────────
  // 2. Double Click Event
  // ────────────────────────────────────────────────────────────
  document
    .getElementById("dblclick-box")
    .addEventListener("dblclick", function () {
      var colors = ["#ffcdd2", "#c8e6c9", "#bbdefb", "#fff9c4", "#d1c4e9"];
      this.style.background = colors[Math.floor(Math.random() * colors.length)];
      setOutput("dblclick-output", "Background color changed!");
    });

  // ────────────────────────────────────────────────────────────
  // 3. Mouse Events (mouseenter, mouseleave, mousemove)
  // ────────────────────────────────────────────────────────────
  var mouseArea = document.getElementById("mouse-area");

  mouseArea.addEventListener("mouseenter", function () {
    setOutput("mouse-output", "Mouse entered the area.");
  });

  mouseArea.addEventListener("mouseleave", function () {
    setOutput("mouse-output", "Mouse left the area.");
  });

  mouseArea.addEventListener("mousemove", function (e) {
    var rect = this.getBoundingClientRect();
    var x = Math.round(e.clientX - rect.left);
    var y = Math.round(e.clientY - rect.top);
    setOutput("mouse-output", "Mouse position — X: " + x + ", Y: " + y);
  });

  // ────────────────────────────────────────────────────────────
  // 4. Keyboard Events (keydown, keyup)
  // ────────────────────────────────────────────────────────────
  var keyInput = document.getElementById("key-input");

  keyInput.addEventListener("keydown", function (e) {
    setOutput(
      "key-output",
      'Key DOWN → key: "' + e.key + '"  |  code: "' + e.code + '"'
    );
  });

  keyInput.addEventListener("keyup", function (e) {
    setOutput(
      "key-output",
      'Key UP   → key: "' + e.key + '"  |  value: "' + this.value + '"'
    );
  });

  // ────────────────────────────────────────────────────────────
  // 5. Form & Input Events (input, change, submit)
  // ────────────────────────────────────────────────────────────
  var nameInput = document.getElementById("name-input");
  var colorSelect = document.getElementById("color-select");
  var demoForm = document.getElementById("demo-form");

  nameInput.addEventListener("input", function () {
    setOutput("form-output", "Typing: " + this.value);
  });

  colorSelect.addEventListener("change", function () {
    setOutput("form-output", "Color changed to: " + this.value);
  });

  demoForm.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload
    var name = nameInput.value;
    var color = colorSelect.value || "none";
    setOutput(
      "form-output",
      'Form submitted! Name: "' + name + '", Color: "' + color + '"'
    );
  });

  // ────────────────────────────────────────────────────────────
  // 6. Focus & Blur Events
  // ────────────────────────────────────────────────────────────
  var focusInput = document.getElementById("focus-input");

  focusInput.addEventListener("focus", function () {
    setOutput("focus-output", "Input is focused.");
    this.style.borderColor = "#0f3460";
  });

  focusInput.addEventListener("blur", function () {
    setOutput("focus-output", "Input lost focus (blur).");
    this.style.borderColor = "#ccc";
  });

  // ────────────────────────────────────────────────────────────
  // 7. Event Delegation (single listener on parent <ul>)
  // ────────────────────────────────────────────────────────────
  var todoList = document.getElementById("todo-list");
  var todoCounter = 3;

  // One listener on the <ul> handles all <li> clicks
  todoList.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("done");
      setOutput(
        "delegation-output",
        'Toggled: "' + e.target.textContent + '"'
      );
    }
  });

  document.getElementById("add-todo-btn").addEventListener("click", function () {
    todoCounter++;
    var li = document.createElement("li");
    li.textContent = "New item #" + todoCounter;
    todoList.appendChild(li);
    setOutput("delegation-output", "Added: " + li.textContent);
  });

  // ────────────────────────────────────────────────────────────
  // 8. Drag & Drop Events
  // ────────────────────────────────────────────────────────────
  var dragSource = document.getElementById("drag-source");
  var dropTarget = document.getElementById("drop-target");

  dragSource.addEventListener("dragstart", function (e) {
    e.dataTransfer.setData("text/plain", "hello-drag");
    setOutput("drag-output", "Drag started...");
  });

  dropTarget.addEventListener("dragover", function (e) {
    e.preventDefault(); // allow drop
    this.classList.add("drag-over");
  });

  dropTarget.addEventListener("dragleave", function () {
    this.classList.remove("drag-over");
  });

  dropTarget.addEventListener("drop", function (e) {
    e.preventDefault();
    this.classList.remove("drag-over");
    var data = e.dataTransfer.getData("text/plain");
    setOutput("drag-output", "Dropped! Data received: " + data);
  });

  // ────────────────────────────────────────────────────────────
  // 9. Scroll Event
  // ────────────────────────────────────────────────────────────
  document.getElementById("scroll-box").addEventListener("scroll", function () {
    var pct = Math.round(
      (this.scrollTop / (this.scrollHeight - this.clientHeight)) * 100
    );
    setOutput("scroll-output", "Scrolled " + pct + "% of the container.");
  });

  // ────────────────────────────────────────────────────────────
  // 10. Custom Events (dispatching & listening)
  // ────────────────────────────────────────────────────────────
  var customSection = document.getElementById("custom-section");

  // Listen for a custom event
  customSection.addEventListener("app:notify", function (e) {
    setOutput(
      "custom-output",
      "Custom event received! Detail → " + e.detail.message
    );
  });

  document
    .getElementById("dispatch-btn")
    .addEventListener("click", function () {
      var event = new CustomEvent("app:notify", {
        bubbles: true,
        detail: { message: "Hello from a custom event!" },
      });
      customSection.dispatchEvent(event);
    });

  // ────────────────────────────────────────────────────────────
  // 11. Event Propagation — Capturing & Bubbling
  // ────────────────────────────────────────────────────────────
  var log = [];

  document
    .getElementById("outer-box")
    .addEventListener(
      "click",
      function () {
        log.push("outer-capture");
      },
      true
    ); // capturing

  document
    .getElementById("inner-box")
    .addEventListener(
      "click",
      function () {
        log.push("inner-capture");
      },
      true
    );

  document.getElementById("inner-box").addEventListener("click", function () {
    log.push("inner-bubble");
  });

  document.getElementById("outer-box").addEventListener("click", function () {
    log.push("outer-bubble");
    setOutput("propagation-output", "Order: " + log.join(" → "));
    log = [];
  });

  // ────────────────────────────────────────────────────────────
  // 12. Listener Options — { once: true }
  // ────────────────────────────────────────────────────────────
  document.getElementById("once-btn").addEventListener(
    "click",
    function () {
      setOutput(
        "options-output",
        "Clicked! This listener auto-removed itself (once: true). Click again — nothing will happen."
      );
    },
    { once: true }
  );
});
