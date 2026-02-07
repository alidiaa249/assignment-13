{
  function getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function isDateBeforeToday(selectedDate: string): boolean {
    const today = getTodayDate();
    const trimmedDate = selectedDate.trim();
    if (trimmedDate === "") {
      return false;
    }
    return trimmedDate < today && trimmedDate !== today;
  }

  function getDueStatus(dueDate: string): string {
    const today = getTodayDate();
    const trimmedDate = dueDate.trim();

    if (trimmedDate <= today) {
      return `<span class="bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
              <i class="fa-solid fa-triangle-exclamation"></i>
              Overdue
            </span>`;
    } else if (trimmedDate > today) {
      const todayDate = new Date(today);
      const dueDateObj = new Date(trimmedDate);
      const daysDiff = Math.floor(
        (dueDateObj.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (daysDiff >= 1 && daysDiff <= 3) {
        return `<span class="bg-orange-100 text-orange-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide">
              Due Soon
            </span>`;
      }
    }

    return "";
  }

  // model elements
  let addbtn: Element | null = document.querySelector("#add-task-btn");
  let model: Element | null = document.querySelector("#modal-overlay");
  let closemodalbtn: Element | null =
    document.querySelector("#close-modal-btn");
  let cancelbtn = document.querySelector("#cancel-btn");
  let submitbtn: Element | null = document.querySelector("#submit-btn");
  let dateerror: Element | null = document.querySelector("#date-error");

  //form elements
  let tasktitle: Element | null = document.getElementById("task-title");
  let taskpriority: Element | null = document.getElementById("task-priority");
  let taskdesc: Element | null = document.getElementById("task-description");
  let taskdate: Element | null = document.getElementById("task-due-date");

  // ARRAYS
  let todo: Array<Task> = [];
  let progress: Array<Task> = [];
  let complete: Array<Task> = [];

  /// data
  let taskstodo = document.querySelector("#tasks-todo");

  interface Task {
    title: string;
    priority: string;
    description: string;
    dueDate: string;
    createdAt: number;
  }
  let tasks: Task[] = [];


  function saveTasks(): void {
    localStorage.setItem("todoTasks", JSON.stringify(todo));
    localStorage.setItem("progressTasks", JSON.stringify(progress));
    localStorage.setItem("completeTasks", JSON.stringify(complete));
  }

  function loadTasks(): void {
    const todoData = localStorage.getItem("todoTasks");
    const progressData = localStorage.getItem("progressTasks");
    const completeData = localStorage.getItem("completeTasks");

    if (todoData) {
      todo = JSON.parse(todoData);
    }
    if (progressData) {
      progress = JSON.parse(progressData);
    }
    if (completeData) {
      complete = JSON.parse(completeData);
    }
  }


  loadTasks();


  window.addEventListener("load", () => {
    displaytodo();
    displayinprogress();
    displaycompleted();
  });
  cancelbtn?.addEventListener("click", () => {
    model?.classList.add("hidden");
  });
  addbtn?.addEventListener("click", () => {
    model?.classList.remove("hidden");
  });
  closemodalbtn?.addEventListener("click", () => {
    model?.classList.add("hidden");
  });

  function clearForm(): void {
    (tasktitle as HTMLInputElement).value = "";
    (taskpriority as HTMLInputElement).value = "Medium";
    (taskdesc as HTMLTextAreaElement).value = "";
    (taskdate as HTMLTextAreaElement).value = "";
    dateerror?.classList.add("hidden");
  }
  let titleerror = document.getElementById("title-error");
  function addTask(): void {
    let newtask: Task;

    if (isDateBeforeToday((taskdate as HTMLTextAreaElement).value)) {
      dateerror?.classList.remove("hidden");

      return;
    } else if ((tasktitle as HTMLTextAreaElement).value == "") {
      titleerror?.classList.remove("hidden");
    } else {
      newtask = {
        title: (tasktitle as HTMLInputElement).value,
        priority: (taskpriority as HTMLInputElement).value,
        description: (taskdesc as HTMLTextAreaElement).value,
        dueDate: (taskdate as HTMLTextAreaElement).value,
        createdAt: Date.now(),
      };
      model?.classList.add("hidden");
      clearForm();
      todo.push(newtask!);
      saveTasks();
    }
  }

  function getTimeAgo(timestamp: number): string {
    const now = Date.now();
    const diffMs = now - timestamp;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 60) {
      return "just now";
    } else if (diffMins < 60) {
      return diffMins === 1 ? "1m ago" : `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return diffHours === 1 ? "1h ago" : `${diffHours}h ago`;
    } else if (diffDays < 7) {
      return diffDays === 1 ? "1d ago" : `${diffDays}d ago`;
    } else {
      const weeks = Math.floor(diffDays / 7);
      return weeks === 1 ? "1w ago" : `${weeks}w ago`;
    }
  }

  submitbtn?.addEventListener("click", () => {
    addTask();
    displaytodo();

    console.log(todo);
  });

  function displaytodo() {
    let todolength: Element | null = document.querySelector("#todo-length");
    if (todolength) {
      todolength.innerHTML = `${todo.length} task${todo.length === 1 ? "" : "s"}`;
    }
    let cartona = "";
    for (let i = 0; i < todo.length; i++) {
      cartona += ` <div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200" data-task-id="task-1768976206449-fupvo25">
                <!-- Top Bar -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#00${i + 1}</span>
                  </div>
                  <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="task-1768976206449-fupvo25" title="Edit task" data-category="todo" index="${i}" >
                      <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                    </button>
                    <button class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="task-1768976206449-fupvo25" title="Delete task" data-category="todo" index="${i}">
                      <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                    </button>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="font-semibold text-slate-800 mb-2 leading-snug">
                    ${todo[i].title}
                </h3>

                <!-- Description -->

                <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
                ${todo[i].description}
                </p>

                <!-- Tags Row -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <!-- Priority Badge -->
                  
                ${badge(todo[i].priority)}
                ${getDueStatus(todo[i].dueDate)}
                 
                </div>

                <!-- Meta Info -->
                <div class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
                  <div class="flex items-center gap-1.5 text-red-500">
                    <i class="fa-regular fa-calendar"></i>
                    <span>${todo[i].dueDate}</span>
                  </div>

                  <div class="flex items-center gap-1.5" title="Created">
                    <i class="fa-regular fa-clock"></i>
                    <span>${getTimeAgo(todo[i].createdAt)}</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-2">
                  <button class="status-btn start-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200" data-task-id="task-1768976206449-fupvo25" data-status="in-progress" data-category="todo" index="${i}">
                    <i class="fa-solid fa-play pointer-events-none"></i>
                    <span class="pointer-events-none">Start</span>
                  </button>

                  <button class="status-btn text-[11px] complete-btn px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200" data-task-id="task-1768976206449-fupvo25" data-status="completed" data-category="todo" index="${i}">
                    <i class="fa-solid fa-check pointer-events-none"></i>
                    <span class="pointer-events-none">Complete</span>
                  </button>
                </div>
              </div>`;
    }
    if (taskstodo) {
      if (todo.length === 0) {
        taskstodo.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-slate-400">
              <i class="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
              <p class="text-sm">No tasks yet</p>
              <p class="text-xs mt-1">Click + to add one</p>
            </div>`;
      } else {
        taskstodo.innerHTML = cartona;
      }
    }
  }

  //   for first todo btn
  taskstodo?.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".start-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      startbtnfun(category as string, index as string);
    }
  });
  taskstodo?.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".complete-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      completebtnfun(category as string, index as string);
    }
  });
  document.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".delete-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      deletefun(category as string, index as string);
    }
  });
  document.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".edit-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      update(category as string, index as string);
    }
  });

  function badge(badge: string) {
    switch (badge) {
      case "low":
        return `<span class="bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    Low
                  </span>`;
        break;
      case "medium":
        return `<span class="bg-amber-50 text-amber-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
                    <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Medium
                  </span>`;
        break;
      case "high":
        return `<span class="bg-red-50 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
                    <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    High Priority
                  </span>`;
        break;
    }
  }

  function startbtnfun(category: string, index: String) {
    if (category == "todo") {
      progress.push(todo[Number(index)]);
      todo.splice(Number(index), 1);
      displaytodo();
      displayinprogress();
      saveTasks();

      console.log(progress);
    } else if (category == "complete") {
      progress.push(complete[Number(index)]);
      complete.splice(Number(index), 1);
      displayinprogress();
      displaycompleted();
      saveTasks();
    }
  }
  function completebtnfun(category: string, index: String) {
    if (category == "todo") {
      complete.push(todo[Number(index)]);
      todo.splice(Number(index), 1);
      displaytodo();

      displaycompleted();
      saveTasks();

      console.log(complete);
    } else if (category == "progress") {
      complete.push(progress[Number(index)]);
      progress.splice(Number(index), 1);
      displayinprogress();
      displaycompleted();
      saveTasks();
    }
  }
  function todobtnfun(category: string, index: String) {
    if (category == "progress") {
      todo.push(progress[Number(index)]);
      progress.splice(Number(index), 1);
      displaytodo();
      displayinprogress();
      saveTasks();

      console.log(complete);
    } else if (category == "complete") {
      todo.push(complete[Number(index)]);
      complete.splice(Number(index), 1);

      displaycompleted();
      displaytodo();
      saveTasks();
    }
  }

  let tasksinprogress: Element | null =
    document.querySelector("#tasks-in-progress");
  tasksinprogress?.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".todo-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      todobtnfun(category as string, index as string);
    }
  });
  tasksinprogress?.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".complete-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      completebtnfun(category as string, index as string);
    }
  });

  function displayinprogress() {
    let inprogresslength: Element | null =
      document.querySelector("#inprogress-length");
    if (inprogresslength) {
      inprogresslength.innerHTML = `${progress.length} task${progress.length === 1 ? "" : "s"}`;
    }
    let cartona = "";
    for (let i = 0; i < progress.length; i++) {
      cartona += `<div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200" data-task-id="task-1768976184170-ppgu7be">
                <!-- Top Bar -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#00${i + 1}</span>
                  </div>
                  <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="task-1768976184170-ppgu7be" title="Edit task" data-category="progress" index="${i}"  >
                      <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                    </button>
                    <button class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="task-1768976184170-ppgu7be" title="Delete task" data-category="progress" index="${i}">
                      <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                    </button>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="font-semibold text-slate-800 mb-2 leading-snug">
                ${progress[i].title}
                </h3>

                <!-- Description -->

                <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
                  ${progress[i].description}
                </p>

                <!-- Tags Row -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <!-- Priority Badge -->
              
${badge(progress[i].priority)}
${getDueStatus(progress[i].dueDate)}
                
                </div>

                <!-- Meta Info -->
                <div class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
                  <div class="flex items-center gap-1.5 text-orange-500">
                    <i class="fa-regular fa-calendar"></i>
                    <span>${progress[i].dueDate}</span>
                  </div>

                  <div class="flex items-center gap-1.5" title="Created">
                    <i class="fa-regular fa-clock"></i>
                    <span>${getTimeAgo(progress[i].createdAt)}</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-2">
                  <button class="status-btn todo-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700" data-task-id="task-1768976184170-ppgu7be" data-status="todo" data-category="progress" index="${i}"
                    <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i>
                    <span class="pointer-events-none">To Do</span>
                  </button>

                  <button class="status-btn complete-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200" data-task-id="task-1768976184170-ppgu7be" data-status="completed" data-category="progress" index="${i}">
                    <i class="fa-solid fa-check pointer-events-none"></i>
                    <span class="pointer-events-none">Complete</span>
                  </button>
                </div>
              </div>`;
    }
    if (progress.length === 0) {
      tasksinprogress!.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-slate-400">
            <i class="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
            <p class="text-sm">No tasks yet</p>
            <p class="text-xs mt-1">Click + to add one</p>
          </div>`;
    } else {
      tasksinprogress!.innerHTML = cartona;
    }
  }

  let taskscompleted: Element | null =
    document.querySelector("#tasks-completed");

  taskscompleted?.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".todo-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      todobtnfun(category as string, index as string);
    }
  });
  taskscompleted?.addEventListener("click", function (e) {
    const target = (e.target as HTMLElement).closest(".start-btn");
    if (target) {
      const category = target.getAttribute("data-category");
      const index = target.getAttribute("index");
      startbtnfun(category as string, index as string);
    }
  });

  function displaycompleted() {
    let completelength: Element | null =
      document.querySelector("#complete-length");
    if (completelength) {
      completelength.innerHTML = `${complete.length} task${complete.length === 1 ? "" : "s"}`;
    }

    let cartona = "";
    for (let i = 0; i < complete.length; i++) {
      cartona += ` <div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 opacity-75" data-task-id="task-1768976236005-9wa38zd">
                <!-- Top Bar -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#00${i + 1}</span>
                  </div>
                  <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="task-1768976236005-9wa38zd" title="Edit task" data-category="complete" index="${i}" >
                      <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                    </button>
                    <button class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="task-1768976236005-9wa38zd" title="Delete task" data-category="complete" index="${i}" >
                      <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                    </button>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="font-semibold text-slate-800 mb-2 leading-snug line-through text-slate-500">
                 ${complete[i].title}
                </h3>

                <!-- Description -->

                <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
                  ${complete[i].description}
                </p>

                <!-- Tags Row -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <!-- Priority Badge -->
                

                ${badge(complete[i].priority)}
                ${getDueStatus(complete[i].dueDate)}
                <span class="bg-emerald-100 text-emerald-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                    <i class="fa-solid fa-check"></i>
                    Done
                  </span>
                </div>

                <!-- Meta Info -->
                <div class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
                  <div class="flex items-center gap-1.5">
                    <i class="fa-regular fa-calendar"></i>
                    <span>${complete[i].dueDate}</span>
                  </div>

                  <div class="flex items-center gap-1.5" title="Created">
                    <i class="fa-regular fa-clock"></i>
                    <span>${getTimeAgo(complete[i].createdAt)}</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-2">
                  <button class="status-btn text-[11px] px-3 todo-btn py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700" data-task-id="task-1768976236005-9wa38zd" data-status="todo" data-category="complete" index="${i}" >
                    <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i>
                    <span class="pointer-events-none">To Do</span>
                  </button>

                  <button class="status-btn text-[11px] px-3 start-btn py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200" data-task-id="task-1768976236005-9wa38zd" data-status="in-progress" data-category="complete" index="${i}" >
                    <i class="fa-solid fa-play pointer-events-none"></i>
                    <span class="pointer-events-none">Start</span>
                  </button>
                </div>
              </div>`;
    }
    if (complete.length === 0) {
      taskscompleted!.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-slate-400">
            <i class="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
            <p class="text-sm">No tasks yet</p>
            <p class="text-xs mt-1">Click + to add one</p>
          </div>`;
    } else {
      taskscompleted!.innerHTML = cartona;
    }
  }

  function deletefun(category: string, index: string) {
    if (category == "todo") {
      todo.splice(Number(index), 1);
      displaytodo();
      saveTasks();
    } else if (category == "progress") {
      progress.splice(Number(index), 1);
      displayinprogress();
      saveTasks();
    } else if (category == "complete") {
      complete.splice(Number(index), 1);
      displaycompleted();
      saveTasks();
    }
  }

  let updatebtn = document.querySelector("#update-btn");

  updatebtn?.addEventListener("click", function () {
    const category = updatebtn?.getAttribute("data-update-category");
    const index = updatebtn?.getAttribute("data-update-index");

    if (!category || !index) return;

    let updated: Task = {
      title: (tasktitle as HTMLInputElement).value,
      priority: (taskpriority as HTMLInputElement).value,
      description: (taskdesc as HTMLTextAreaElement).value,
      dueDate: (taskdate as HTMLTextAreaElement).value,
      createdAt: Date.now(),
    };

    if (category == "todo") {
      todo.splice(Number(index), 1, updated);
      displaytodo();
      saveTasks();
    } else if (category == "progress") {
      progress.splice(Number(index), 1, updated);
      displayinprogress();
      saveTasks();
    } else if (category == "complete") {
      complete.splice(Number(index), 1, updated);
      displaycompleted();
      saveTasks();
    }

    model?.classList.add("hidden");
    updatebtn?.classList.add("hidden");
    submitbtn?.classList.remove("hidden");
    clearForm();
  });

  function update(category: string, index: string) {
    updatebtn?.classList.remove("hidden");
    submitbtn?.classList.add("hidden");
    model?.classList.remove("hidden");

    updatebtn?.setAttribute("data-update-category", category);
    updatebtn?.setAttribute("data-update-index", index);

    if (category == "todo") {
      (tasktitle as HTMLInputElement).value = todo[Number(index)].title;
      (taskpriority as HTMLInputElement).value = todo[Number(index)].priority;
      (taskdesc as HTMLTextAreaElement).value = todo[Number(index)].description;
      (taskdate as HTMLTextAreaElement).value = todo[Number(index)].dueDate;
    } else if (category == "progress") {
      (tasktitle as HTMLInputElement).value = progress[Number(index)].title;
      (taskpriority as HTMLInputElement).value =
        progress[Number(index)].priority;
      (taskdesc as HTMLTextAreaElement).value =
        progress[Number(index)].description;
      (taskdate as HTMLTextAreaElement).value = progress[Number(index)].dueDate;
    } else if (category == "complete") {
      (tasktitle as HTMLInputElement).value = complete[Number(index)].title;
      (taskpriority as HTMLInputElement).value =
        complete[Number(index)].priority;
      (taskdesc as HTMLTextAreaElement).value =
        complete[Number(index)].description;
      (taskdate as HTMLTextAreaElement).value = complete[Number(index)].dueDate;
    }
  }
}
