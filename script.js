const servicename = "FocusDay";
let issubscribed = false;
let submitcount = 0;


function makesubscribemessage(email, subscribed) {
    if (subscribed == true)
        return email + "로 알림 신청이 완료되었습니다. ";

    return "이메일을 입력한 뒤 신청해주세요.";}

const subscribeForm = document.querySelector("#subscribe-form");
const emailInput = document.querySelector("#email");
const subscribeButton = document.querySelector("#subscribe-button");
const subscribeMessage = document.querySelector("#subscribe-message");

function handleSubscribe(event) {
    event.preventDefault();

    const subscribeEmail = emailInput.value.trim();

    if (subscribeEmail === "") {
        subscribeMessage.textContent =
          "이메일을 입력한 뒤 신청해주세요.";
        emailInput.focus();
        return;
    }

    issubscribed = true;
    submitcount += 1;

    subscribeMessage.textContent = 
      makesubscribemessage(subscribeEmail, issubscribed);
      
    
    subscribeMessage.classList.add("is-success");

    subscribeButton.textContent = "신청 완료";
    subscribeButton.disabled = true;


}


subscribeForm.addEventListener("submit", handleSubscribe);

const themebutton = document.querySelector("#themebutton");
const nicknameinput = document.querySelector("#nickname");
const nicknameCount = document.querySelector("#nicknamecount");
const agreeCheck = document.querySelector("#agreecheck");
const agreemessage = document.querySelector("#agreemessage");
const startbutton = document.querySelector("#startbutton"); 

function handleThemeClick() {
    const isdark = document.body.classList.toggle("dark");

    themebutton.textContent = isdark ? "라이트 모드" : "다크 모드";
}    

themebutton.addEventListener("click", handleThemeClick);

function handleNicknameInput() {
    const maxLength = nicknameinput.maxLength;
    const currentLength = Math.min(nicknameinput.value.length, maxLength);
    nicknameCount.textContent = currentLength + " / " + maxLength;
}

nicknameinput.addEventListener("input", handleNicknameInput);

function handleAgreeChange() {
    const agreed = agreeCheck.checked;

    startbutton.disabled = !agreed;
    agreemessage.textContent = agreed ? 
    "설정을 시작할 수 있습니다." : "안내 사항을 확인해 주세요.";

    if (agreed) {
        agreemessage.classList.add("is-ready");
    } else {
        agreemessage.classList.remove("is-ready");
    }
}

agreeCheck.addEventListener("change", handleAgreeChange);

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanel() {
    tabs.forEach(function (tab) {
        tab.classList.remove("is-active");
        tab.setAttribute("aria-selected", "false");
        tab.setAttribute("tabindex", "-1");

    });
    panels.forEach(function (panel) {
        panel.classList.remove("is-active");
        panel.hidden = true;
    });
} 

function activateTab(clickedTab) {
    const targetselector = clickedTab.dataset.target;
    const targetPanel = document.querySelector(targetselector);
    
    clickedTab.classList.add("is-active");
    clickedTab.setAttribute("aria-selected","true");
    clickedTab.setAttribute("tabindex", "0");

    targetPanel.classList.add("is-active");
    targetPanel.hidden = false;
}

function handleTabClick(event) {
    resetTabsAndPanel();
    activateTab(event.currentTarget);
}

tabs.forEach(function (tab, index) {
    tab.addEventListener("click", handleTabClick);
    tab.addEventListener("keydown", function (event) {
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index + tabs.length - 1) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        resetTabsAndPanel();
        activateTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
    });
});

const mainNav = document.querySelector("#main-nav");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelectorAll(".main-nav a");

function updateCurrentNav() {
    const hash = window.location.hash;
    navLinks.forEach(function (link) {
        const current = hash ? link.getAttribute("href") === hash : link === navLinks[0];
        link.classList.toggle("is-current", current);
        if (current) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
    const currentLink = document.querySelector('.main-nav a[aria-current="page"]');
    const pageName = currentLink ? currentLink.textContent.trim() : "홈";
    document.title = pageName + " | FocusDay";
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !mainNav.classList.contains("is-open")) return;
    mainNav.classList.remove("is-open");
    menuToggle.textContent = "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.textContent = "메뉴 열기";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

const planningFlow = document.querySelector("#planning-flow");
const flowSteps = planningFlow.querySelectorAll(".step");
const progressItems = planningFlow.querySelectorAll(".progress-item");
const titleInput = document.querySelector("#plan-title");
const titleError = document.querySelector("#plan-title-error");
const titleNext = document.querySelector("#title-next");
const durationRange = document.querySelector("#duration-range");
const durationValue = document.querySelector("#duration-value");
const reviewOption = document.querySelector("#review-option");
const reviewOptions = document.querySelector("#review-options");
const optionPrev = document.querySelector("#option-prev");
const optionNext = document.querySelector("#option-next");
const summaryPrev = document.querySelector("#summary-prev");
const finishButton = document.querySelector("#finish-button");
const restartButton = document.querySelector("#restart-button");
const openChecklist = document.querySelector("#open-checklist");
const checklistBack = document.querySelector("#checklist-back");
const checklistRestart = document.querySelector("#checklist-restart");
const checklistPlanTitle = document.querySelector("#checklist-plan-title");
const completePlanTitle = document.querySelector("#complete-plan-title");
const checklistDuration = document.querySelector("#checklist-duration");
const checklistReviewCount = document.querySelector("#checklist-review-count");
const checklistReview = document.querySelector("#checklist-review");
const reviewQuestions = checklistReview.querySelectorAll("li");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskError = document.querySelector("#task-error");
const taskList = document.querySelector("#task-list");
const taskEmptyMessage = document.querySelector("#task-empty-message");
const taskCompleteMessage = document.querySelector("#task-complete-message");
const taskProgressText = document.querySelector("#task-progress-text");
const taskProgress = document.querySelector("#task-progress");
const taskFilterButtons = document.querySelectorAll(".task-filter-button");
const taskFilterCount = document.querySelector("#task-filter-count");
const taskFilterEmptyMessage = document.querySelector("#task-filter-empty-message");
const taskShowAll = document.querySelector("#task-show-all");
let currentTaskFilter = "all";
const taskHelp = document.querySelector("#task-help");
const taskCharCount = document.querySelector("#task-char-count");
const taskSubmitButton = document.querySelector("#task-submit-button");
const taskSubmitStatus = document.querySelector("#task-submit-status");
const taskNoteOption = document.querySelector("#task-note-option");
const taskNoteFields = document.querySelector("#task-note-fields");
const taskNote = document.querySelector("#task-note");
const taskNoteError = document.querySelector("#task-note-error");
let isSubmittingTask = false;
let taskSubmitTimer = null;
const summaryTitle = document.querySelector("#summary-title");
const summaryDuration = document.querySelector("#summary-duration");
const summaryReview = document.querySelector("#summary-review");
const durationValues = ["간단하게", "보통", "자세하게"];

const formData = {
    title: "", duration: "보통", review: false, reviewCount: "2"
};

const draftKey = "focusday-plan-draft-v1";
const draftNotice = document.querySelector("#draft-notice");
const draftStatus = document.querySelector("#draft-status");
const draftDiscard = document.querySelector("#draft-discard");
let currentStep = 0;

function clearDraft() {
    try {
        sessionStorage.removeItem(draftKey);
    } catch {
        draftNotice.hidden = false;
        draftDiscard.hidden = true;
        draftStatus.textContent = "임시 보관 내용을 지우지 못했습니다. 새로고침하면 이전 내용이 불러와질 수 있습니다.";
        return false;
    }
    draftNotice.hidden = true;
    draftDiscard.hidden = true;
    draftStatus.textContent = "";
    return true;
}

function saveDraft() {
    if (planningFlow.hidden || currentStep > 2) return;
    const draft = {
        title: titleInput.value,
        nickname: nicknameinput.value,
        duration: durationRange.value,
        review: reviewOption.checked,
        reviewCount: document.querySelector('input[name="review-count"]:checked').value,
        step: currentStep
    };
    if (!draft.title.trim() && !draft.nickname.trim() && draft.duration === "1" &&
        !draft.review && draft.reviewCount === "2") {
        clearDraft();
        return;
    }
    try {
        sessionStorage.setItem(draftKey, JSON.stringify(draft));
        draftNotice.hidden = false;
        draftDiscard.hidden = false;
        if (draftStatus.textContent !== "작성 내용을 임시 보관했습니다.") {
            draftStatus.textContent = "작성 내용을 임시 보관했습니다.";
        }
    } catch {
        draftNotice.hidden = false;
        draftDiscard.hidden = true;
        draftStatus.textContent = "임시 보관에 실패했습니다. 새로고침하면 작성 내용이 사라질 수 있습니다.";
    }
}

function readDraft() {
    try {
        const draft = JSON.parse(sessionStorage.getItem(draftKey));
        if (!draft || typeof draft.title !== "string") return null;
        return draft;
    } catch {
        return null;
    }
}

function updateSummary() {
    formData.title = titleInput.value.trim();
    formData.duration = durationValues[durationRange.value];
    formData.review = reviewOption.checked;
    formData.reviewCount = document.querySelector('input[name="review-count"]:checked').value;
    summaryTitle.textContent = formData.title;
    summaryDuration.textContent = formData.duration;
    summaryReview.textContent = formData.review ? formData.reviewCount + "개 포함" : "미포함";
}

function restoreDraft() {
    const draft = readDraft();
    if (!draft) return;

    titleInput.value = draft.title;
    nicknameinput.value = typeof draft.nickname === "string" ? draft.nickname.slice(0, 10) : "";
    handleNicknameInput();
    durationRange.value = ["0", "1", "2"].includes(draft.duration) ? draft.duration : "1";
    durationValue.value = durationValues[durationRange.value];
    reviewOption.checked = draft.review === true;
    const count = ["1", "2", "3"].includes(draft.reviewCount) ? draft.reviewCount : "2";
    document.querySelector('input[name="review-count"][value="' + count + '"]').checked = true;
    reviewOptions.hidden = !reviewOption.checked;
    reviewOptions.disabled = !reviewOption.checked;
    reviewOption.setAttribute("aria-expanded", String(reviewOption.checked));
    updateSummary();

    const validStep = Number.isInteger(draft.step) && draft.step >= 0 && draft.step <= 2;
    const step = validStep && titleInput.value.trim() ? draft.step : 0;
    agreeCheck.checked = true;
    handleAgreeChange();
    planningFlow.hidden = false;
    showstep(step, false);
    draftNotice.hidden = false;
    draftDiscard.hidden = false;
    draftStatus.textContent = "작성 내용을 불러왔습니다. " + (step + 1) + "단계부터 이어서 작성하세요.";
}

function showstep(index, save = true) {
    flowSteps.forEach((step, i) => { step.hidden = i !== index; });
    progressItems.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
    });
    currentStep = index;
    startbutton.textContent = "현재 계획 이어가기";
    const firstControl = flowSteps[index].querySelector("input:not([disabled]), button:not([disabled])");
    if (firstControl) firstControl.focus();
    if (save && index <= 2) saveDraft();
}

const planningDialog = document.querySelector("#planning-dialog");
const planningCancel = document.querySelector("#planning-cancel");
const planningConfirm = document.querySelector("#planning-confirm");

function revokePlanningAgreement() {
    agreeCheck.checked = false;
    planningFlow.hidden = true;
    handleAgreeChange();
    agreeCheck.focus();
}

startbutton.addEventListener("click", () => {
    if (!agreeCheck.checked) return;
    if (!planningFlow.hidden) {
        showstep(currentStep, false);
        return;
    }
    planningDialog.showModal();
});
planningCancel.addEventListener("click", () => {
    planningDialog.close();
    revokePlanningAgreement();
});

planningDialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    planningDialog.close();
    revokePlanningAgreement();
});

planningConfirm.addEventListener("click", () => {
    if (!agreeCheck.checked) return;
    planningDialog.close();
    planningFlow.hidden = false;
    showstep(0);
    planningFlow.scrollIntoView({behavior: "smooth"});
    titleInput.focus();
});

function validateTitle() {
    const value = titleInput.value.trim();
    if (!value) {
        titleError.textContent = "계획 제목을 입력해 주세요.";
        titleInput.classList.add("has-error");
        titleInput.setAttribute("aria-invalid", "true");
        titleInput.focus();
        return false;
    }

    titleError.textContent = "";
    titleInput.classList.remove("has-error");
    titleInput.setAttribute("aria-invalid", "false");
    formData.title = value;
    return true;
}

titleInput.addEventListener("input", function () {
    if (titleInput.value.trim()) {
        titleError.textContent = "";
        titleInput.classList.remove("has-error");
        titleInput.setAttribute("aria-invalid", "false");
    }
    saveDraft();
});

titleNext.addEventListener("click", () => {
    if (!validateTitle()) return;
    showstep(1);
});

durationRange.addEventListener("input", () => {
    durationValue.value = durationValues[durationRange.value];
    saveDraft();
});

reviewOption.addEventListener("change", () => {
    reviewOptions.hidden = !reviewOption.checked;
    reviewOptions.disabled = !reviewOption.checked;
    reviewOption.setAttribute("aria-expanded", String(reviewOption.checked));
    saveDraft();
});

document.querySelectorAll('input[name="review-count"]').forEach(function (radio) {
    radio.addEventListener("change", saveDraft);
});
nicknameinput.addEventListener("input", saveDraft);

optionPrev.addEventListener("click", () => showstep(0));
optionNext.addEventListener("click", () => {
    updateSummary();
    showstep(2);
});

summaryPrev.addEventListener("click", () => showstep(1));
finishButton.addEventListener("click", () => {
    completePlanTitle.textContent = formData.title;
    clearDraft();
    showstep(3);
});

draftDiscard.addEventListener("click", function () {
    if (restartPlanning()) {
        draftNotice.hidden = false;
        draftStatus.textContent = "처음부터 입력할 수 있습니다.";
    }
});

function updateTaskProgress() {
    const tasks = taskList.querySelectorAll("li");
    const checkedTasks = taskList.querySelectorAll('input[type="checkbox"]:checked');

    taskProgressText.textContent = checkedTasks.length + " / " + tasks.length + "개 완료";
    taskProgress.max = tasks.length === 0 ? 1 : tasks.length;
    taskProgress.value = checkedTasks.length;

    taskEmptyMessage.hidden = tasks.length !== 0;
    taskCompleteMessage.hidden = tasks.length === 0 || checkedTasks.length !== tasks.length;
    updateTaskFilter();
}

function updateTaskFilter() {
    const tasks = taskList.querySelectorAll("li");
    let visibleCount = 0;

    tasks.forEach(function (item) {
        const done = item.classList.contains("is-done");
        const visible = currentTaskFilter === "all" ||
            (currentTaskFilter === "todo" && !done) ||
            (currentTaskFilter === "done" && done);
        item.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    taskFilterButtons.forEach(function (button) {
        const active = button.dataset.filter === currentTaskFilter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    const filterName = document.querySelector('.task-filter-button[aria-pressed="true"]').textContent.trim();
    taskFilterCount.textContent = filterName + " 할 일 " + visibleCount + "개가 표시됩니다.";
    taskFilterEmptyMessage.hidden = tasks.length === 0 || visibleCount !== 0;
    taskShowAll.hidden = tasks.length === 0 || visibleCount !== 0;
    if (visibleCount === 0) {
        taskFilterEmptyMessage.textContent = currentTaskFilter === "done"
            ? "완료한 할 일이 없습니다. 다른 필터를 선택해 주세요."
            : "미완료인 할 일이 없습니다. 다른 필터를 선택해 주세요.";
    }
}

taskFilterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentTaskFilter = button.dataset.filter;
        updateTaskFilter();
    });
});

taskShowAll.addEventListener("click", function () {
    currentTaskFilter = "all";
    updateTaskFilter();
    taskFilterButtons[0].focus();
});

function updateTaskInputFeedback() {
    const raw = taskInput.value;
    const length = raw.length;
    const valid = raw.trim().length >= 2;

    taskCharCount.textContent = length + " / 40자";
    taskInput.classList.toggle("is-valid", valid);
    taskHelp.textContent = raw.trim().length === 0 ? "2~40자로 입력해 주세요."
        : valid ? "입력 조건을 충족했습니다." : "할 일을 2자 이상 입력해 주세요.";
    taskHelp.classList.toggle("is-valid", valid);
    if (valid) {
        taskError.textContent = "";
        taskInput.classList.remove("has-error");
        taskInput.setAttribute("aria-invalid", "false");
    } else if (taskInput.classList.contains("has-error")) {
        taskError.textContent = raw.trim().length === 0 ? "할 일을 입력해 주세요."
            : "할 일을 2자 이상 입력해 주세요.";
    }
}

function updateTaskNoteFields() {
    const enabled = taskNoteOption.checked;
    taskNoteFields.hidden = !enabled;
    taskNote.disabled = !enabled || isSubmittingTask;
    taskNote.required = enabled;
    taskNoteOption.setAttribute("aria-expanded", String(enabled));
    taskNoteError.textContent = "";
    taskNote.classList.remove("has-error");
    taskNote.setAttribute("aria-invalid", "false");
}

function setTaskSubmitState(isLoading) {
    isSubmittingTask = isLoading;
    taskForm.setAttribute("aria-busy", String(isLoading));
    taskSubmitButton.disabled = isLoading;
    taskSubmitButton.textContent = isLoading ? "추가 중…" : "할 일 추가하기";
    taskInput.disabled = isLoading;
    taskNoteOption.disabled = isLoading;
    taskNote.disabled = isLoading || !taskNoteOption.checked;
}

function showTaskSubmitMessage(message, status) {
    taskSubmitStatus.textContent = message;
    taskSubmitStatus.className = "task-submit-status";
    if (status) taskSubmitStatus.classList.add("is-" + status);
}

function showTaskInputError(message, input, error) {
    error.textContent = message;
    input.classList.add("has-error");
    input.setAttribute("aria-invalid", "true");
    showTaskSubmitMessage("", "");
    input.focus();
}

function addTaskToList(taskText, taskNoteText) {
    const listItem = document.createElement("li");
    const taskLabel = document.createElement("label");
    const checkbox = document.createElement("input");
    const taskInfo = document.createElement("span");
    const taskName = document.createElement("span");
    const removeButton = document.createElement("button");

    checkbox.type = "checkbox";
    taskInfo.className = "task-info";
    taskName.className = "task-name";
    taskName.textContent = taskText;
    taskInfo.appendChild(taskName);
    if (taskNoteText) {
        const noteLabel = document.createElement("small");
        noteLabel.className = "task-note-label";
        noteLabel.textContent = "메모: " + taskNoteText;
        taskInfo.appendChild(noteLabel);
    }
    taskLabel.appendChild(checkbox);
    taskLabel.appendChild(taskInfo);
    removeButton.type = "button";
    removeButton.textContent = "삭제";
    removeButton.setAttribute("aria-label", taskText + " 삭제");

    listItem.appendChild(taskLabel);
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);

    checkbox.addEventListener("change", function () {
        listItem.classList.toggle("is-done", checkbox.checked);
        updateTaskProgress();
        if (listItem.hidden) {
            document.querySelector('.task-filter-button[aria-pressed="true"]').focus();
        }
    });
    removeButton.addEventListener("click", function () {
        let nextTask = listItem.nextElementSibling;
        while (nextTask && nextTask.hidden) {
            nextTask = nextTask.nextElementSibling;
        }
        listItem.remove();
        updateTaskProgress();
        const nextButton = nextTask ? nextTask.querySelector("button") : null;
        if (nextButton) nextButton.focus();
        else document.querySelector('.task-filter-button[aria-pressed="true"]').focus();
    });
    updateTaskProgress();
}

function addTask(event) {
    event.preventDefault();
    if (isSubmittingTask) return;

    const taskText = taskInput.value.trim();
    const taskNoteText = taskNoteOption.checked ? taskNote.value.trim() : "";

    if (taskText.length === 0) {
        showTaskInputError("할 일을 입력해 주세요.", taskInput, taskError);
        return;
    }
    if (taskText.length < 2) {
        showTaskInputError("할 일을 2자 이상 입력해 주세요.", taskInput, taskError);
        return;
    }
    if (taskNoteOption.checked && !taskNoteText) {
        showTaskInputError("메모를 입력하거나 메모 추가를 해제해 주세요.", taskNote, taskNoteError);
        return;
    }

    showTaskSubmitMessage("할 일을 추가하고 있습니다.", "loading");
    setTaskSubmitState(true);
    taskSubmitTimer = setTimeout(function () {
        taskSubmitTimer = null;
        const existing = taskList.querySelectorAll(".task-name");
        let duplicate = false;
        existing.forEach(function (item) {
            if (item.textContent.toLowerCase() === taskText.toLowerCase()) duplicate = true;
        });
        setTaskSubmitState(false);
        if (duplicate) {
            showTaskSubmitMessage("추가 실패: 같은 할 일이 이미 있습니다. 내용을 수정한 뒤 다시 추가해 주세요.", "error");
            taskInput.focus();
            return;
        }

        if (currentTaskFilter === "done") currentTaskFilter = "todo";
        addTaskToList(taskText, taskNoteText);
        taskInput.value = "";
        taskNote.value = "";
        updateTaskInputFeedback();
        showTaskSubmitMessage("할 일을 체크리스트에 추가했습니다.", "success");
        taskInput.focus();
    }, 600);
}

taskForm.addEventListener("submit", addTask);
taskInput.addEventListener("input", function () {
    updateTaskInputFeedback();
    showTaskSubmitMessage("", "");
});
taskNoteOption.addEventListener("change", function () {
    updateTaskNoteFields();
    showTaskSubmitMessage("", "");
});
taskNote.addEventListener("input", function () {
    if (taskNote.value.trim() !== "") {
        taskNoteError.textContent = "";
        taskNote.classList.remove("has-error");
        taskNote.setAttribute("aria-invalid", "false");
    }
    showTaskSubmitMessage("", "");
});

openChecklist.addEventListener("click", function () {
    checklistPlanTitle.textContent = formData.title;
    checklistDuration.textContent = formData.duration;
    checklistReviewCount.textContent = formData.review ? formData.reviewCount + "개" : "미포함";
    checklistReview.hidden = !formData.review;
    reviewQuestions.forEach(function (question, index) {
        question.hidden = index >= Number(formData.reviewCount);
    });
    showstep(4);
    updateTaskProgress();
    taskInput.focus();
});

checklistBack.addEventListener("click", function () {
    if (isSubmittingTask) return;
    showstep(3);
});

function resetChecklist() {
    if (taskSubmitTimer !== null) {
        clearTimeout(taskSubmitTimer);
        taskSubmitTimer = null;
    }
    setTaskSubmitState(false);
    taskList.textContent = "";
    currentTaskFilter = "all";
    taskInput.value = "";
    taskError.textContent = "";
    taskInput.classList.remove("has-error");
    taskInput.setAttribute("aria-invalid", "false");
    taskNoteOption.checked = false;
    taskNote.value = "";
    updateTaskNoteFields();
    updateTaskInputFeedback();
    showTaskSubmitMessage("", "");
    checklistPlanTitle.textContent = "";
    checklistDuration.textContent = "";
    checklistReviewCount.textContent = "";
    checklistReview.hidden = true;
    updateTaskProgress();
}

function restartPlanning() {
    completePlanTitle.textContent = "";
    nicknameinput.value = "";
    handleNicknameInput();
    formData.title = "";
    formData.duration = "보통";
    formData.review = false;
    formData.reviewCount = "2";
    titleInput.value = "";
    titleError.textContent = "";
    titleInput.classList.remove("has-error");
    titleInput.setAttribute("aria-invalid", "false");
    durationRange.value = "1";
    durationValue.value = "보통";
    reviewOption.checked = false;
    reviewOptions.hidden = true;
    reviewOptions.disabled = true;
    reviewOption.setAttribute("aria-expanded", "false");
    document.querySelector('input[name="review-count"][value="2"]').checked = true;
    summaryTitle.textContent = "";
    summaryDuration.textContent = "";
    summaryReview.textContent = "";
    resetChecklist();
    const cleared = clearDraft();
    showstep(0, false);
    titleInput.focus();
    return cleared;
}

restartButton.addEventListener("click", restartPlanning);
checklistRestart.addEventListener("click", restartPlanning);



restoreDraft();
