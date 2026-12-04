import { mountBalanceLab } from "./balance.js";
import { mountRoleStage } from "./role-stage.js";
import { mountDiagramLab } from "./diagram.js";
import { mountSurgeonLab } from "./surgeon.js";
import { mountSorterLab } from "./sorter.js";
import { mountBuilderLab } from "./builder.js";

const REGISTRY = {
  balance: mountBalanceLab,
  role: mountRoleStage,
  diagram: mountDiagramLab,
  surgeon: mountSurgeonLab,
  sorter: mountSorterLab,
  builder: mountBuilderLab
};

export function mountToy(container, toy, onComplete = () => {}) {
  const fn = REGISTRY[toy.type];
  if (!fn) {
    container.innerHTML = `<p class="feedback bad">Unknown interactive lab type: ${toy.type}</p>`;
    return;
  }
  fn(container, toy, onComplete);
}
