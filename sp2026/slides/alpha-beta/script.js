const NODE_LAYOUT = [
  {
    id: "root",
    role: "max",
    title: "根节点 MAX",
    display: "MAX",
    shape: "triangle-up",
    x: 500,
    y: 70,
    children: ["leftMin", "rightMin"],
  },
  {
    id: "leftMin",
    role: "min",
    title: "左侧 MIN 节点",
    display: "MIN",
    shape: "triangle-down",
    parent: "root",
    edgeLabel: "a",
    x: 250,
    y: 215,
    children: ["leftLeftMax", "leftRightMax"],
  },
  {
    id: "rightMin",
    role: "min",
    title: "右侧 MIN 节点",
    display: "MIN",
    shape: "triangle-down",
    parent: "root",
    edgeLabel: "h",
    x: 750,
    y: 215,
    children: ["rightLeftMax", "rightRightMax"],
  },
  {
    id: "leftLeftMax",
    role: "max",
    title: "左下 MAX 节点",
    display: "MAX",
    shape: "triangle-up",
    parent: "leftMin",
    edgeLabel: "b",
    x: 120,
    y: 430,
    children: ["cLeaf", "dLeaf"],
  },
  {
    id: "leftRightMax",
    role: "max",
    title: "左中 MAX 节点",
    display: "MAX",
    shape: "triangle-up",
    parent: "leftMin",
    edgeLabel: "e",
    x: 380,
    y: 430,
    children: ["fLeaf", "gLeaf"],
  },
  {
    id: "rightLeftMax",
    role: "max",
    title: "右中 MAX 节点",
    display: "MAX",
    shape: "triangle-up",
    parent: "rightMin",
    edgeLabel: "i",
    x: 620,
    y: 430,
    children: ["jLeaf", "kLeaf"],
  },
  {
    id: "rightRightMax",
    role: "max",
    title: "右下 MAX 节点",
    display: "MAX",
    shape: "triangle-up",
    parent: "rightMin",
    edgeLabel: "l",
    x: 880,
    y: 430,
    children: ["mLeaf", "nLeaf"],
  },
  {
    id: "cLeaf",
    role: "leaf",
    title: "叶子 c",
    parent: "leftLeftMax",
    edgeLabel: "c",
    edgeDescription: "c=10",
    shape: "square",
    x: 55,
    y: 650,
    value: 10,
  },
  {
    id: "dLeaf",
    role: "leaf",
    title: "叶子 d",
    parent: "leftLeftMax",
    edgeLabel: "d",
    edgeDescription: "d=6",
    shape: "square",
    x: 185,
    y: 650,
    value: 6,
  },
  {
    id: "fLeaf",
    role: "leaf",
    title: "叶子 f",
    parent: "leftRightMax",
    edgeLabel: "f",
    edgeDescription: "f=100",
    shape: "square",
    x: 315,
    y: 650,
    value: 100,
  },
  {
    id: "gLeaf",
    role: "leaf",
    title: "叶子 g",
    parent: "leftRightMax",
    edgeLabel: "g",
    edgeDescription: "g=8",
    shape: "square",
    x: 445,
    y: 650,
    value: 8,
  },
  {
    id: "jLeaf",
    role: "leaf",
    title: "叶子 j",
    parent: "rightLeftMax",
    edgeLabel: "j",
    edgeDescription: "j=1",
    shape: "square",
    x: 575,
    y: 650,
    value: 1,
  },
  {
    id: "kLeaf",
    role: "leaf",
    title: "叶子 k",
    parent: "rightLeftMax",
    edgeLabel: "k",
    edgeDescription: "k=2",
    shape: "square",
    x: 705,
    y: 650,
    value: 2,
  },
  {
    id: "mLeaf",
    role: "leaf",
    title: "叶子 m",
    parent: "rightRightMax",
    edgeLabel: "m",
    edgeDescription: "m=20",
    shape: "square",
    x: 835,
    y: 650,
    value: 20,
  },
  {
    id: "nLeaf",
    role: "leaf",
    title: "叶子 n",
    parent: "rightRightMax",
    edgeLabel: "n",
    edgeDescription: "n=4",
    shape: "square",
    x: 965,
    y: 650,
    value: 4,
  },
];

const NODE_MAP = Object.fromEntries(NODE_LAYOUT.map((node) => [node.id, node]));

const EDGE_LAYOUT = NODE_LAYOUT.filter((node) => node.parent).map((node) => ({
  id: node.edgeLabel,
  label: node.edgeLabel,
  from: node.parent,
  to: node.id,
}));

const LEAF_COUNT = NODE_LAYOUT.filter((node) => node.role === "leaf").length;

const state = {
  steps: [],
  stepIndex: 0,
  isAutoplaying: false,
  autoplayTimer: null,
  speed: 1,
};

const refs = {
  treeSvg: document.querySelector("#tree-svg"),
  treeOverlay: document.querySelector("#tree-overlay"),
  stepCounter: document.querySelector("#step-counter"),
  bestValue: document.querySelector("#best-value"),
  prunedBranches: document.querySelector("#pruned-branches"),
  currentPath: document.querySelector("#current-path"),
  visitedLeaves: document.querySelector("#visited-leaves"),
  rootBounds: document.querySelector("#root-bounds"),
  stepTag: document.querySelector("#step-tag"),
  stepTitle: document.querySelector("#step-title"),
  stepDescription: document.querySelector("#step-description"),
  logList: document.querySelector("#log-list"),
  prevBtn: document.querySelector("#prev-btn"),
  stepBtn: document.querySelector("#step-btn"),
  autoplayBtn: document.querySelector("#autoplay-btn"),
  resetBtn: document.querySelector("#reset-btn"),
  speedRange: document.querySelector("#speed-range"),
  speedLabel: document.querySelector("#speed-label"),
};

function buildBaseNodes() {
  return Object.fromEntries(
    NODE_LAYOUT.map((node) => [
      node.id,
      {
        id: node.id,
        role: node.role,
        value: node.role === "leaf" ? node.value : null,
        alpha: null,
        beta: null,
        visited: false,
        current: false,
        pruned: false,
        cutRoot: false,
      },
    ]),
  );
}

function buildBaseEdges() {
  return Object.fromEntries(
    EDGE_LAYOUT.map((edge) => [
      edge.id,
      {
        id: edge.id,
        visited: false,
        active: false,
        pruned: false,
        cut: false,
      },
    ]),
  );
}

function formatBound(value) {
  if (value === Number.NEGATIVE_INFINITY) return "-inf";
  if (value === Number.POSITIVE_INFINITY) return "+inf";
  if (value === null || value === undefined) return "-";
  return String(value);
}

function formatPath(pathEdges) {
  if (!pathEdges.length) return "root";
  return `root → ${pathEdges.join(" → ")}`;
}

function clearCurrent(nodes, edges) {
  Object.values(nodes).forEach((node) => {
    node.current = false;
  });
  Object.values(edges).forEach((edge) => {
    edge.active = false;
  });
}

function activatePath(pathEdges, edges) {
  pathEdges.forEach((label) => {
    if (edges[label]) {
      edges[label].active = true;
      edges[label].visited = true;
    }
  });
}

function snapshot(nodes, edges, extra = {}) {
  const clonedNodes = Object.fromEntries(
    Object.entries(nodes).map(([id, node]) => [id, { ...node }]),
  );
  const clonedEdges = Object.fromEntries(
    Object.entries(edges).map(([id, edge]) => [id, { ...edge }]),
  );

  return {
    nodes: clonedNodes,
    edges: clonedEdges,
    ...extra,
  };
}

function markSubtree(nodes, edges, nodeId, isCutRoot = false) {
  const def = NODE_MAP[nodeId];
  const node = nodes[nodeId];

  node.pruned = true;
  if (isCutRoot) {
    node.cutRoot = true;
  }

  if (def.edgeLabel) {
    edges[def.edgeLabel].pruned = true;
    if (isCutRoot) {
      edges[def.edgeLabel].cut = true;
    }
  }

  (def.children || []).forEach((childId) => {
    markSubtree(nodes, edges, childId, false);
  });
}

function describeEnter(def, alpha, beta) {
  if (def.role === "min") {
    return `${def.title} 继承边界 alpha=${formatBound(alpha)}、beta=${formatBound(
      beta,
    )}，它会在自己的孩子里选择更小的值。`;
  }

  return `${def.title} 继承边界 alpha=${formatBound(alpha)}、beta=${formatBound(
    beta,
  )}，它会在自己的孩子里选择更大的值。`;
}

function describeUpdate(def, childDef, best, alpha, beta) {
  if (def.role === "max") {
    return `${def.title} 比较完分支 ${childDef.edgeLabel} 后，当前最好值变成 ${best}，于是 alpha 更新为 ${formatBound(
      alpha,
    )}。`;
  }

  return `${def.title} 比较完分支 ${childDef.edgeLabel} 后，当前最好值变成 ${best}，于是 beta 更新为 ${formatBound(
    beta,
  )}。`;
}

function describePrune(def, remainingChildren, alpha, beta) {
  const labels = remainingChildren.map((childId) => NODE_MAP[childId].edgeLabel).join("、");

  return `${def.title} 处出现 alpha=${formatBound(alpha)} >= beta=${formatBound(
    beta,
  )}，剩余分支 ${labels} 已经不可能影响祖先节点决策，因此直接剪枝。`;
}

function generateSteps() {
  const nodes = buildBaseNodes();
  const edges = buildBaseEdges();
  const steps = [];
  let visitedLeaves = 0;
  const prunedCuts = [];

  function pushStep(payload) {
    steps.push(
      snapshot(nodes, edges, {
        visitedLeaves,
        prunedCuts: [...prunedCuts],
        ...payload,
      }),
    );
  }

  function focusNode(nodeId, pathEdges) {
    clearCurrent(nodes, edges);
    nodes[nodeId].current = true;
    activatePath(pathEdges, edges);
  }

  function evaluate(nodeId, alpha, beta, pathEdges = []) {
    const def = NODE_MAP[nodeId];
    const node = nodes[nodeId];
    const nextPathEdges = def.edgeLabel ? [...pathEdges, def.edgeLabel] : [...pathEdges];

    node.visited = true;

    if (def.edgeLabel) {
      edges[def.edgeLabel].visited = true;
    }

    if (def.role === "leaf") {
      visitedLeaves += 1;
      focusNode(nodeId, nextPathEdges);
      pushStep({
        type: "leaf",
        title: `访问 ${def.edgeDescription}`,
        description: `到达 ${def.title}，这是一个叶子节点，静态估值直接返回 ${def.value}。`,
        currentPath: nextPathEdges,
      });
      return def.value;
    }

    node.alpha = alpha;
    node.beta = beta;

    if (nodeId !== "root") {
      focusNode(nodeId, nextPathEdges);
      pushStep({
        type: "enter",
        title: `进入 ${def.title}`,
        description: describeEnter(def, alpha, beta),
        currentPath: nextPathEdges,
      });
    }

    if (def.role === "max") {
      let best = Number.NEGATIVE_INFINITY;

      for (let index = 0; index < def.children.length; index += 1) {
        const childId = def.children[index];
        const childDef = NODE_MAP[childId];
        const childValue = evaluate(childId, alpha, beta, nextPathEdges);

        best = Math.max(best, childValue);
        alpha = Math.max(alpha, best);
        node.value = best;
        node.alpha = alpha;
        node.beta = beta;

        focusNode(nodeId, nextPathEdges);
        pushStep({
          type: "update",
          title: `${def.title} 更新为 ${best}`,
          description: describeUpdate(def, childDef, best, alpha, beta),
          currentPath: nextPathEdges,
        });

        if (alpha >= beta && index < def.children.length - 1) {
          const remainingChildren = def.children.slice(index + 1);

          remainingChildren.forEach((remainingId) => {
            prunedCuts.push(NODE_MAP[remainingId].edgeLabel);
            markSubtree(nodes, edges, remainingId, true);
          });

          focusNode(nodeId, nextPathEdges);
          pushStep({
            type: "prune",
            title: `${def.title} 触发剪枝`,
            description: describePrune(def, remainingChildren, alpha, beta),
            currentPath: nextPathEdges,
          });
          break;
        }
      }

      return best;
    }

    let best = Number.POSITIVE_INFINITY;

    for (let index = 0; index < def.children.length; index += 1) {
      const childId = def.children[index];
      const childDef = NODE_MAP[childId];
      const childValue = evaluate(childId, alpha, beta, nextPathEdges);

      best = Math.min(best, childValue);
      beta = Math.min(beta, best);
      node.value = best;
      node.alpha = alpha;
      node.beta = beta;

      focusNode(nodeId, nextPathEdges);
      pushStep({
        type: "update",
        title: `${def.title} 更新为 ${best}`,
        description: describeUpdate(def, childDef, best, alpha, beta),
        currentPath: nextPathEdges,
      });

      if (alpha >= beta && index < def.children.length - 1) {
        const remainingChildren = def.children.slice(index + 1);

        remainingChildren.forEach((remainingId) => {
          prunedCuts.push(NODE_MAP[remainingId].edgeLabel);
          markSubtree(nodes, edges, remainingId, true);
        });

        focusNode(nodeId, nextPathEdges);
        pushStep({
          type: "prune",
          title: `${def.title} 触发剪枝`,
          description: describePrune(def, remainingChildren, alpha, beta),
          currentPath: nextPathEdges,
        });
        break;
      }
    }

    return best;
  }

  focusNode("root", []);
  nodes.root.visited = true;
  nodes.root.alpha = Number.NEGATIVE_INFINITY;
  nodes.root.beta = Number.POSITIVE_INFINITY;
  pushStep({
    type: "start",
    title: "从根节点开始",
    description:
      "根节点是 MAX，初始边界 alpha=-inf、beta=+inf。我们按照图片中的从左到右顺序，先搜索 a 这条分支。",
    currentPath: [],
  });

  const rootValue = evaluate("root", Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, []);

  focusNode("root", []);
  nodes.root.value = rootValue;
  pushStep({
    type: "done",
    title: `搜索完成，根节点取值 ${rootValue}`,
    description:
      "左侧 MIN 子树返回 10，把根节点 alpha 提升到了 10；随后右侧 MIN 子树在得到 2 后直接剪掉 l 子树，因此最终根节点仍然选择 10。",
    currentPath: [],
  });

  return steps;
}

function getEdgeEndpoints(edge) {
  const from = NODE_MAP[edge.from];
  const to = NODE_MAP[edge.to];

  let startY = from.y;
  let endY = to.y;

  if (from.role === "max") {
    startY += 42;
  } else if (from.role === "min") {
    startY += 46;
  }

  if (to.role === "max" || to.role === "min") {
    endY -= 44;
  } else {
    endY -= 40;
  }

  return {
    x1: from.x,
    y1: startY,
    x2: to.x,
    y2: endY,
  };
}

function makeSvg(tag, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  return el;
}

function renderEdges(step) {
  refs.treeSvg.innerHTML = "";

  EDGE_LAYOUT.forEach((edge) => {
    const edgeState = step.edges[edge.id];
    const { x1, y1, x2, y2 } = getEdgeEndpoints(edge);
    const labelX = (x1 + x2) / 2;
    const labelY = (y1 + y2) / 2 - 10;

    refs.treeSvg.appendChild(
      makeSvg("line", {
        x1,
        y1,
        x2,
        y2,
        class: `tree-edge${edgeState.visited ? " visited" : ""}${edgeState.active ? " active" : ""}${edgeState.pruned ? " pruned" : ""}`,
      }),
    );

    const label = makeSvg("text", {
      x: labelX,
      y: labelY,
      class: "edge-label",
    });
    label.textContent = edge.label;
    refs.treeSvg.appendChild(label);

    if (edgeState.cut) {
      const crossX = labelX + 18;
      const crossY = labelY + 20;

      refs.treeSvg.appendChild(
        makeSvg("line", {
          x1: crossX - 14,
          y1: crossY - 14,
          x2: crossX + 14,
          y2: crossY + 14,
          class: "prune-cross",
        }),
      );
      refs.treeSvg.appendChild(
        makeSvg("line", {
          x1: crossX + 14,
          y1: crossY - 14,
          x2: crossX - 14,
          y2: crossY + 14,
          class: "prune-cross",
        }),
      );
    }
  });
}

function renderNodes(step) {
  refs.treeOverlay.innerHTML = "";

  NODE_LAYOUT.forEach((layout) => {
    const node = step.nodes[layout.id];
    const article = document.createElement("article");

    article.className = `tree-node ${layout.shape} ${node.role} ${node.current ? "current" : ""} ${node.visited ? "visited" : ""} ${node.pruned ? "pruned" : ""}`;
    article.style.left = `${layout.x}px`;
    article.style.top = `${layout.y}px`;

    if (layout.role === "leaf") {
      article.innerHTML = `
        <div class="node-name">${layout.edgeLabel}</div>
        <div class="node-value">${layout.value}</div>
      `;
    } else {
      article.innerHTML = `
        <div class="node-role">${layout.display}</div>
        <div class="node-value">${node.value ?? "?"}</div>
        <div class="node-bounds">a ${formatBound(node.alpha)} / b ${formatBound(node.beta)}</div>
      `;
    }

    if (node.cutRoot) {
      const cross = document.createElement("div");
      cross.className = "node-cross";
      cross.textContent = "×";
      article.appendChild(cross);
    }

    refs.treeOverlay.appendChild(article);
  });
}

function renderSummary(step) {
  refs.stepCounter.textContent = `${state.stepIndex + 1} / ${state.steps.length}`;
  refs.bestValue.textContent = step.nodes.root.value ?? "-";
  refs.prunedBranches.textContent = step.prunedCuts.length ? step.prunedCuts.join(", ") : "无";
  refs.currentPath.textContent = formatPath(step.currentPath);
  refs.visitedLeaves.textContent = `${step.visitedLeaves} / ${LEAF_COUNT}`;
  refs.rootBounds.textContent = `${formatBound(step.nodes.root.alpha)} / ${formatBound(step.nodes.root.beta)}`;

  refs.stepTag.textContent =
    {
      start: "初始化",
      enter: "进入节点",
      leaf: "叶子求值",
      update: "更新边界",
      prune: "发生剪枝",
      done: "完成",
    }[step.type] || "过程";
  refs.stepTitle.textContent = step.title;
  refs.stepDescription.textContent = step.description;
}

function renderLog() {
  refs.logList.innerHTML = "";

  state.steps.slice(0, state.stepIndex + 1).forEach((step, index) => {
    const item = document.createElement("div");
    item.className = `log-item ${index === state.stepIndex ? "active" : ""}`;
    item.innerHTML = `
      <strong>Step ${index + 1}</strong>
      <h4>${step.title}</h4>
      <p>${step.description}</p>
    `;
    refs.logList.appendChild(item);
  });

  refs.logList.scrollTop = refs.logList.scrollHeight;
}

function render() {
  const step = state.steps[state.stepIndex];

  renderEdges(step);
  renderNodes(step);
  renderSummary(step);
  renderLog();

  refs.prevBtn.disabled = state.stepIndex === 0;
  refs.stepBtn.disabled = state.stepIndex >= state.steps.length - 1;
  refs.autoplayBtn.textContent = state.isAutoplaying ? "暂停播放" : "自动播放";
}

function stopAutoplay() {
  state.isAutoplaying = false;
  if (state.autoplayTimer) {
    window.clearInterval(state.autoplayTimer);
    state.autoplayTimer = null;
  }
  refs.autoplayBtn.textContent = "自动播放";
}

function stepForward() {
  if (state.stepIndex < state.steps.length - 1) {
    state.stepIndex += 1;
    render();
    return;
  }

  stopAutoplay();
}

function stepBackward() {
  if (state.stepIndex > 0) {
    state.stepIndex -= 1;
    render();
  }
}

function startAutoplay() {
  stopAutoplay();
  state.isAutoplaying = true;
  refs.autoplayBtn.textContent = "暂停播放";

  state.autoplayTimer = window.setInterval(() => {
    if (state.stepIndex >= state.steps.length - 1) {
      stopAutoplay();
      return;
    }

    stepForward();
  }, 1400 / state.speed);
}

function rebuild() {
  stopAutoplay();
  state.steps = generateSteps();
  state.stepIndex = 0;
  render();
}

function bindEvents() {
  refs.prevBtn.addEventListener("click", stepBackward);
  refs.stepBtn.addEventListener("click", stepForward);
  refs.resetBtn.addEventListener("click", rebuild);
  refs.autoplayBtn.addEventListener("click", () => {
    if (state.isAutoplaying) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });
  refs.speedRange.addEventListener("input", (event) => {
    state.speed = Number(event.target.value);
    refs.speedLabel.textContent = `${state.speed.toFixed(1)}x`;

    if (state.isAutoplaying) {
      startAutoplay();
    }
  });
}

function init() {
  state.steps = generateSteps();
  bindEvents();
  render();
}

init();

// Keep all branches in view by default. The full-size view scrolls within the diagram.
const stage = document.querySelector('.tree-stage');
const diagram = stage.querySelector('.tree-canvas');
const toggleZoom = document.getElementById('view-tree');
function fitTree() {
  const canZoom = stage.clientWidth < diagram.offsetWidth;
  const zoomed = canZoom && toggleZoom.getAttribute('aria-pressed') === 'true';
  toggleZoom.hidden = !canZoom;
  toggleZoom.textContent = zoomed ? '查看全图' : '放大查看';
  const scale = zoomed ? 1 : Math.min(1, stage.clientWidth / diagram.offsetWidth);
  diagram.style.transform = 'scale(' + scale + ')';
  stage.style.height = (diagram.offsetHeight * scale) + 'px';
  stage.style.overflow = zoomed ? 'auto' : 'hidden';
  stage.scrollLeft = zoomed ? (diagram.offsetWidth - stage.clientWidth) / 2 : 0;
}
toggleZoom.addEventListener('click', () => {
  toggleZoom.setAttribute('aria-pressed', toggleZoom.getAttribute('aria-pressed') !== 'true');
  fitTree();
});
new ResizeObserver(fitTree).observe(stage);
fitTree();
