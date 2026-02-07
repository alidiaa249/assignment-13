{
    function getTodayDate() {
        var today = new Date();
        var year = today.getFullYear();
        var month = String(today.getMonth() + 1).padStart(2, "0");
        var day = String(today.getDate()).padStart(2, "0");
        return "".concat(year, "-").concat(month, "-").concat(day);
    }
    function isDateBeforeToday(selectedDate) {
        var today = getTodayDate();
        var trimmedDate = selectedDate.trim();
        if (trimmedDate === "") {
            return false;
        }
        return trimmedDate < today && trimmedDate !== today;
    }
    function getDueStatus(dueDate) {
        var today = getTodayDate();
        var trimmedDate = dueDate.trim();
        if (trimmedDate <= today) {
            return "<span class=\"bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1\">\n              <i class=\"fa-solid fa-triangle-exclamation\"></i>\n              Overdue\n            </span>";
        }
        else if (trimmedDate > today) {
            var todayDate = new Date(today);
            var dueDateObj = new Date(trimmedDate);
            var daysDiff = Math.floor((dueDateObj.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24));
            if (daysDiff >= 1 && daysDiff <= 3) {
                return "<span class=\"bg-orange-100 text-orange-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide\">\n              Due Soon\n            </span>";
            }
        }
        return "";
    }
    // model elements
    var addbtn = document.querySelector("#add-task-btn");
    var model_1 = document.querySelector("#modal-overlay");
    var closemodalbtn = document.querySelector("#close-modal-btn");
    var cancelbtn = document.querySelector("#cancel-btn");
    var submitbtn_1 = document.querySelector("#submit-btn");
    var dateerror_1 = document.querySelector("#date-error");
    //form elements
    var tasktitle_1 = document.getElementById("task-title");
    var taskpriority_1 = document.getElementById("task-priority");
    var taskdesc_1 = document.getElementById("task-description");
    var taskdate_1 = document.getElementById("task-due-date");
    // ARRAYS
    var todo_1 = [];
    var progress_1 = [];
    var complete_1 = [];
    /// data
    var taskstodo_1 = document.querySelector("#tasks-todo");
    var tasks = [];
    function saveTasks() {
        localStorage.setItem("todoTasks", JSON.stringify(todo_1));
        localStorage.setItem("progressTasks", JSON.stringify(progress_1));
        localStorage.setItem("completeTasks", JSON.stringify(complete_1));
    }
    function loadTasks() {
        var todoData = localStorage.getItem("todoTasks");
        var progressData = localStorage.getItem("progressTasks");
        var completeData = localStorage.getItem("completeTasks");
        if (todoData) {
            todo_1 = JSON.parse(todoData);
        }
        if (progressData) {
            progress_1 = JSON.parse(progressData);
        }
        if (completeData) {
            complete_1 = JSON.parse(completeData);
        }
    }
    loadTasks();
    window.addEventListener("load", function () {
        displaytodo();
        displayinprogress();
        displaycompleted();
    });
    cancelbtn === null || cancelbtn === void 0 ? void 0 : cancelbtn.addEventListener("click", function () {
        model_1 === null || model_1 === void 0 ? void 0 : model_1.classList.add("hidden");
    });
    addbtn === null || addbtn === void 0 ? void 0 : addbtn.addEventListener("click", function () {
        model_1 === null || model_1 === void 0 ? void 0 : model_1.classList.remove("hidden");
    });
    closemodalbtn === null || closemodalbtn === void 0 ? void 0 : closemodalbtn.addEventListener("click", function () {
        model_1 === null || model_1 === void 0 ? void 0 : model_1.classList.add("hidden");
    });
    function clearForm() {
        tasktitle_1.value = "";
        taskpriority_1.value = "Medium";
        taskdesc_1.value = "";
        taskdate_1.value = "";
        dateerror_1 === null || dateerror_1 === void 0 ? void 0 : dateerror_1.classList.add("hidden");
    }
    var titleerror_1 = document.getElementById("title-error");
    function addTask() {
        var newtask;
        if (isDateBeforeToday(taskdate_1.value)) {
            dateerror_1 === null || dateerror_1 === void 0 ? void 0 : dateerror_1.classList.remove("hidden");
            return;
        }
        else if (tasktitle_1.value == "") {
            titleerror_1 === null || titleerror_1 === void 0 ? void 0 : titleerror_1.classList.remove("hidden");
        }
        else {
            newtask = {
                title: tasktitle_1.value,
                priority: taskpriority_1.value,
                description: taskdesc_1.value,
                dueDate: taskdate_1.value,
                createdAt: Date.now(),
            };
            model_1 === null || model_1 === void 0 ? void 0 : model_1.classList.add("hidden");
            clearForm();
            todo_1.push(newtask);
            saveTasks();
        }
    }
    function getTimeAgo(timestamp) {
        var now = Date.now();
        var diffMs = now - timestamp;
        var diffSecs = Math.floor(diffMs / 1000);
        var diffMins = Math.floor(diffSecs / 60);
        var diffHours = Math.floor(diffMins / 60);
        var diffDays = Math.floor(diffHours / 24);
        if (diffSecs < 60) {
            return "just now";
        }
        else if (diffMins < 60) {
            return diffMins === 1 ? "1m ago" : "".concat(diffMins, "m ago");
        }
        else if (diffHours < 24) {
            return diffHours === 1 ? "1h ago" : "".concat(diffHours, "h ago");
        }
        else if (diffDays < 7) {
            return diffDays === 1 ? "1d ago" : "".concat(diffDays, "d ago");
        }
        else {
            var weeks = Math.floor(diffDays / 7);
            return weeks === 1 ? "1w ago" : "".concat(weeks, "w ago");
        }
    }
    submitbtn_1 === null || submitbtn_1 === void 0 ? void 0 : submitbtn_1.addEventListener("click", function () {
        addTask();
        displaytodo();
        console.log(todo_1);
    });
    function displaytodo() {
        var todolength = document.querySelector("#todo-length");
        if (todolength) {
            todolength.innerHTML = "".concat(todo_1.length, " task").concat(todo_1.length === 1 ? "" : "s");
        }
        var cartona = "";
        for (var i = 0; i < todo_1.length; i++) {
            cartona += " <div class=\"group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200\" data-task-id=\"task-1768976206449-fupvo25\">\n                <!-- Top Bar -->\n                <div class=\"flex items-center justify-between mb-3\">\n                  <div class=\"flex items-center gap-2\">\n                    <span class=\"w-2 h-2 rounded-full bg-slate-300\"></span>\n                    <span class=\"text-[10px] font-medium text-slate-400 uppercase tracking-wider\">#00".concat(i + 1, "</span>\n                  </div>\n                  <div class=\"flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity\">\n                    <button class=\"edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\" data-task-id=\"task-1768976206449-fupvo25\" title=\"Edit task\" data-category=\"todo\" index=\"").concat(i, "\" >\n                      <i class=\"fa-solid fa-pen text-xs pointer-events-none\"></i>\n                    </button>\n                    <button class=\"delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\" data-task-id=\"task-1768976206449-fupvo25\" title=\"Delete task\" data-category=\"todo\" index=\"").concat(i, "\">\n                      <i class=\"fa-solid fa-trash-can text-xs pointer-events-none\"></i>\n                    </button>\n                  </div>\n                </div>\n\n                <!-- Title -->\n                <h3 class=\"font-semibold text-slate-800 mb-2 leading-snug\">\n                    ").concat(todo_1[i].title, "\n                </h3>\n\n                <!-- Description -->\n\n                <p class=\"text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2\">\n                ").concat(todo_1[i].description, "\n                </p>\n\n                <!-- Tags Row -->\n                <div class=\"flex flex-wrap items-center gap-2 mb-4\">\n                  <!-- Priority Badge -->\n                  \n                ").concat(badge(todo_1[i].priority), "\n                ").concat(getDueStatus(todo_1[i].dueDate), "\n                 \n                </div>\n\n                <!-- Meta Info -->\n                <div class=\"flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100\">\n                  <div class=\"flex items-center gap-1.5 text-red-500\">\n                    <i class=\"fa-regular fa-calendar\"></i>\n                    <span>").concat(todo_1[i].dueDate, "</span>\n                  </div>\n\n                  <div class=\"flex items-center gap-1.5\" title=\"Created\">\n                    <i class=\"fa-regular fa-clock\"></i>\n                    <span>").concat(getTimeAgo(todo_1[i].createdAt), "</span>\n                  </div>\n                </div>\n\n                <!-- Action Buttons -->\n                <div class=\"flex flex-wrap gap-2\">\n                  <button class=\"status-btn start-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200\" data-task-id=\"task-1768976206449-fupvo25\" data-status=\"in-progress\" data-category=\"todo\" index=\"").concat(i, "\">\n                    <i class=\"fa-solid fa-play pointer-events-none\"></i>\n                    <span class=\"pointer-events-none\">Start</span>\n                  </button>\n\n                  <button class=\"status-btn text-[11px] complete-btn px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200\" data-task-id=\"task-1768976206449-fupvo25\" data-status=\"completed\" data-category=\"todo\" index=\"").concat(i, "\">\n                    <i class=\"fa-solid fa-check pointer-events-none\"></i>\n                    <span class=\"pointer-events-none\">Complete</span>\n                  </button>\n                </div>\n              </div>");
        }
        if (taskstodo_1) {
            if (todo_1.length === 0) {
                taskstodo_1.innerHTML = "<div class=\"flex flex-col items-center justify-center py-12 text-slate-400\">\n              <i class=\"fa-regular fa-folder-open text-4xl mb-3 opacity-50\"></i>\n              <p class=\"text-sm\">No tasks yet</p>\n              <p class=\"text-xs mt-1\">Click + to add one</p>\n            </div>";
            }
            else {
                taskstodo_1.innerHTML = cartona;
            }
        }
    }
    //   for first todo btn
    taskstodo_1 === null || taskstodo_1 === void 0 ? void 0 : taskstodo_1.addEventListener("click", function (e) {
        var target = e.target.closest(".start-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            startbtnfun(category, index);
        }
    });
    taskstodo_1 === null || taskstodo_1 === void 0 ? void 0 : taskstodo_1.addEventListener("click", function (e) {
        var target = e.target.closest(".complete-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            completebtnfun(category, index);
        }
    });
    document.addEventListener("click", function (e) {
        var target = e.target.closest(".delete-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            deletefun(category, index);
        }
    });
    document.addEventListener("click", function (e) {
        var target = e.target.closest(".edit-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            update(category, index);
        }
    });
    function badge(badge) {
        switch (badge) {
            case "low":
                return "<span class=\"bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide\">\n                    <span class=\"w-1.5 h-1.5 rounded-full bg-blue-500\"></span>\n                    Low\n                  </span>";
                break;
            case "medium":
                return "<span class=\"bg-amber-50 text-amber-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide\">\n                    <span class=\"w-1.5 h-1.5 rounded-full bg-amber-500\"></span>\n                    Medium\n                  </span>";
                break;
            case "high":
                return "<span class=\"bg-red-50 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide\">\n                    <span class=\"w-1.5 h-1.5 rounded-full bg-red-500\"></span>\n                    High Priority\n                  </span>";
                break;
        }
    }
    function startbtnfun(category, index) {
        if (category == "todo") {
            progress_1.push(todo_1[Number(index)]);
            todo_1.splice(Number(index), 1);
            displaytodo();
            displayinprogress();
            saveTasks();
            console.log(progress_1);
        }
        else if (category == "complete") {
            progress_1.push(complete_1[Number(index)]);
            complete_1.splice(Number(index), 1);
            displayinprogress();
            displaycompleted();
            saveTasks();
        }
    }
    function completebtnfun(category, index) {
        if (category == "todo") {
            complete_1.push(todo_1[Number(index)]);
            todo_1.splice(Number(index), 1);
            displaytodo();
            displaycompleted();
            saveTasks();
            console.log(complete_1);
        }
        else if (category == "progress") {
            complete_1.push(progress_1[Number(index)]);
            progress_1.splice(Number(index), 1);
            displayinprogress();
            displaycompleted();
            saveTasks();
        }
    }
    function todobtnfun(category, index) {
        if (category == "progress") {
            todo_1.push(progress_1[Number(index)]);
            progress_1.splice(Number(index), 1);
            displaytodo();
            displayinprogress();
            saveTasks();
            console.log(complete_1);
        }
        else if (category == "complete") {
            todo_1.push(complete_1[Number(index)]);
            complete_1.splice(Number(index), 1);
            displaycompleted();
            displaytodo();
            saveTasks();
        }
    }
    var tasksinprogress_1 = document.querySelector("#tasks-in-progress");
    tasksinprogress_1 === null || tasksinprogress_1 === void 0 ? void 0 : tasksinprogress_1.addEventListener("click", function (e) {
        var target = e.target.closest(".todo-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            todobtnfun(category, index);
        }
    });
    tasksinprogress_1 === null || tasksinprogress_1 === void 0 ? void 0 : tasksinprogress_1.addEventListener("click", function (e) {
        var target = e.target.closest(".complete-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            completebtnfun(category, index);
        }
    });
    function displayinprogress() {
        var inprogresslength = document.querySelector("#inprogress-length");
        if (inprogresslength) {
            inprogresslength.innerHTML = "".concat(progress_1.length, " task").concat(progress_1.length === 1 ? "" : "s");
        }
        var cartona = "";
        for (var i = 0; i < progress_1.length; i++) {
            cartona += "<div class=\"group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200\" data-task-id=\"task-1768976184170-ppgu7be\">\n                <!-- Top Bar -->\n                <div class=\"flex items-center justify-between mb-3\">\n                  <div class=\"flex items-center gap-2\">\n                    <span class=\"w-2 h-2 rounded-full bg-amber-400\"></span>\n                    <span class=\"text-[10px] font-medium text-slate-400 uppercase tracking-wider\">#00".concat(i + 1, "</span>\n                  </div>\n                  <div class=\"flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity\">\n                    <button class=\"edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\" data-task-id=\"task-1768976184170-ppgu7be\" title=\"Edit task\" data-category=\"progress\" index=\"").concat(i, "\"  >\n                      <i class=\"fa-solid fa-pen text-xs pointer-events-none\"></i>\n                    </button>\n                    <button class=\"delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\" data-task-id=\"task-1768976184170-ppgu7be\" title=\"Delete task\" data-category=\"progress\" index=\"").concat(i, "\">\n                      <i class=\"fa-solid fa-trash-can text-xs pointer-events-none\"></i>\n                    </button>\n                  </div>\n                </div>\n\n                <!-- Title -->\n                <h3 class=\"font-semibold text-slate-800 mb-2 leading-snug\">\n                ").concat(progress_1[i].title, "\n                </h3>\n\n                <!-- Description -->\n\n                <p class=\"text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2\">\n                  ").concat(progress_1[i].description, "\n                </p>\n\n                <!-- Tags Row -->\n                <div class=\"flex flex-wrap items-center gap-2 mb-4\">\n                  <!-- Priority Badge -->\n              \n").concat(badge(progress_1[i].priority), "\n").concat(getDueStatus(progress_1[i].dueDate), "\n                \n                </div>\n\n                <!-- Meta Info -->\n                <div class=\"flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100\">\n                  <div class=\"flex items-center gap-1.5 text-orange-500\">\n                    <i class=\"fa-regular fa-calendar\"></i>\n                    <span>").concat(progress_1[i].dueDate, "</span>\n                  </div>\n\n                  <div class=\"flex items-center gap-1.5\" title=\"Created\">\n                    <i class=\"fa-regular fa-clock\"></i>\n                    <span>").concat(getTimeAgo(progress_1[i].createdAt), "</span>\n                  </div>\n                </div>\n\n                <!-- Action Buttons -->\n                <div class=\"flex flex-wrap gap-2\">\n                  <button class=\"status-btn todo-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700\" data-task-id=\"task-1768976184170-ppgu7be\" data-status=\"todo\" data-category=\"progress\" index=\"").concat(i, "\"\n                    <i class=\"fa-solid fa-arrow-rotate-left pointer-events-none\"></i>\n                    <span class=\"pointer-events-none\">To Do</span>\n                  </button>\n\n                  <button class=\"status-btn complete-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200\" data-task-id=\"task-1768976184170-ppgu7be\" data-status=\"completed\" data-category=\"progress\" index=\"").concat(i, "\">\n                    <i class=\"fa-solid fa-check pointer-events-none\"></i>\n                    <span class=\"pointer-events-none\">Complete</span>\n                  </button>\n                </div>\n              </div>");
        }
        if (progress_1.length === 0) {
            tasksinprogress_1.innerHTML = "<div class=\"flex flex-col items-center justify-center py-12 text-slate-400\">\n            <i class=\"fa-regular fa-folder-open text-4xl mb-3 opacity-50\"></i>\n            <p class=\"text-sm\">No tasks yet</p>\n            <p class=\"text-xs mt-1\">Click + to add one</p>\n          </div>";
        }
        else {
            tasksinprogress_1.innerHTML = cartona;
        }
    }
    var taskscompleted_1 = document.querySelector("#tasks-completed");
    taskscompleted_1 === null || taskscompleted_1 === void 0 ? void 0 : taskscompleted_1.addEventListener("click", function (e) {
        var target = e.target.closest(".todo-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            todobtnfun(category, index);
        }
    });
    taskscompleted_1 === null || taskscompleted_1 === void 0 ? void 0 : taskscompleted_1.addEventListener("click", function (e) {
        var target = e.target.closest(".start-btn");
        if (target) {
            var category = target.getAttribute("data-category");
            var index = target.getAttribute("index");
            startbtnfun(category, index);
        }
    });
    function displaycompleted() {
        var completelength = document.querySelector("#complete-length");
        if (completelength) {
            completelength.innerHTML = "".concat(complete_1.length, " task").concat(complete_1.length === 1 ? "" : "s");
        }
        var cartona = "";
        for (var i = 0; i < complete_1.length; i++) {
            cartona += " <div class=\"group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 opacity-75\" data-task-id=\"task-1768976236005-9wa38zd\">\n                <!-- Top Bar -->\n                <div class=\"flex items-center justify-between mb-3\">\n                  <div class=\"flex items-center gap-2\">\n                    <span class=\"w-2 h-2 rounded-full bg-emerald-500\"></span>\n                    <span class=\"text-[10px] font-medium text-slate-400 uppercase tracking-wider\">#00".concat(i + 1, "</span>\n                  </div>\n                  <div class=\"flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity\">\n                    <button class=\"edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\" data-task-id=\"task-1768976236005-9wa38zd\" title=\"Edit task\" data-category=\"complete\" index=\"").concat(i, "\" >\n                      <i class=\"fa-solid fa-pen text-xs pointer-events-none\"></i>\n                    </button>\n                    <button class=\"delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors\" data-task-id=\"task-1768976236005-9wa38zd\" title=\"Delete task\" data-category=\"complete\" index=\"").concat(i, "\" >\n                      <i class=\"fa-solid fa-trash-can text-xs pointer-events-none\"></i>\n                    </button>\n                  </div>\n                </div>\n\n                <!-- Title -->\n                <h3 class=\"font-semibold text-slate-800 mb-2 leading-snug line-through text-slate-500\">\n                 ").concat(complete_1[i].title, "\n                </h3>\n\n                <!-- Description -->\n\n                <p class=\"text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2\">\n                  ").concat(complete_1[i].description, "\n                </p>\n\n                <!-- Tags Row -->\n                <div class=\"flex flex-wrap items-center gap-2 mb-4\">\n                  <!-- Priority Badge -->\n                \n\n                ").concat(badge(complete_1[i].priority), "\n                ").concat(getDueStatus(complete_1[i].dueDate), "\n                <span class=\"bg-emerald-100 text-emerald-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1\">\n                    <i class=\"fa-solid fa-check\"></i>\n                    Done\n                  </span>\n                </div>\n\n                <!-- Meta Info -->\n                <div class=\"flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100\">\n                  <div class=\"flex items-center gap-1.5\">\n                    <i class=\"fa-regular fa-calendar\"></i>\n                    <span>").concat(complete_1[i].dueDate, "</span>\n                  </div>\n\n                  <div class=\"flex items-center gap-1.5\" title=\"Created\">\n                    <i class=\"fa-regular fa-clock\"></i>\n                    <span>").concat(getTimeAgo(complete_1[i].createdAt), "</span>\n                  </div>\n                </div>\n\n                <!-- Action Buttons -->\n                <div class=\"flex flex-wrap gap-2\">\n                  <button class=\"status-btn text-[11px] px-3 todo-btn py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700\" data-task-id=\"task-1768976236005-9wa38zd\" data-status=\"todo\" data-category=\"complete\" index=\"").concat(i, "\" >\n                    <i class=\"fa-solid fa-arrow-rotate-left pointer-events-none\"></i>\n                    <span class=\"pointer-events-none\">To Do</span>\n                  </button>\n\n                  <button class=\"status-btn text-[11px] px-3 start-btn py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200\" data-task-id=\"task-1768976236005-9wa38zd\" data-status=\"in-progress\" data-category=\"complete\" index=\"").concat(i, "\" >\n                    <i class=\"fa-solid fa-play pointer-events-none\"></i>\n                    <span class=\"pointer-events-none\">Start</span>\n                  </button>\n                </div>\n              </div>");
        }
        if (complete_1.length === 0) {
            taskscompleted_1.innerHTML = "<div class=\"flex flex-col items-center justify-center py-12 text-slate-400\">\n            <i class=\"fa-regular fa-folder-open text-4xl mb-3 opacity-50\"></i>\n            <p class=\"text-sm\">No tasks yet</p>\n            <p class=\"text-xs mt-1\">Click + to add one</p>\n          </div>";
        }
        else {
            taskscompleted_1.innerHTML = cartona;
        }
    }
    function deletefun(category, index) {
        if (category == "todo") {
            todo_1.splice(Number(index), 1);
            displaytodo();
            saveTasks();
        }
        else if (category == "progress") {
            progress_1.splice(Number(index), 1);
            displayinprogress();
            saveTasks();
        }
        else if (category == "complete") {
            complete_1.splice(Number(index), 1);
            displaycompleted();
            saveTasks();
        }
    }
    var updatebtn_1 = document.querySelector("#update-btn");
    updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.addEventListener("click", function () {
        var category = updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.getAttribute("data-update-category");
        var index = updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.getAttribute("data-update-index");
        if (!category || !index)
            return;
        var updated = {
            title: tasktitle_1.value,
            priority: taskpriority_1.value,
            description: taskdesc_1.value,
            dueDate: taskdate_1.value,
            createdAt: Date.now(),
        };
        if (category == "todo") {
            todo_1.splice(Number(index), 1, updated);
            displaytodo();
            saveTasks();
        }
        else if (category == "progress") {
            progress_1.splice(Number(index), 1, updated);
            displayinprogress();
            saveTasks();
        }
        else if (category == "complete") {
            complete_1.splice(Number(index), 1, updated);
            displaycompleted();
            saveTasks();
        }
        model_1 === null || model_1 === void 0 ? void 0 : model_1.classList.add("hidden");
        updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.classList.add("hidden");
        submitbtn_1 === null || submitbtn_1 === void 0 ? void 0 : submitbtn_1.classList.remove("hidden");
        clearForm();
    });
    function update(category, index) {
        updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.classList.remove("hidden");
        submitbtn_1 === null || submitbtn_1 === void 0 ? void 0 : submitbtn_1.classList.add("hidden");
        model_1 === null || model_1 === void 0 ? void 0 : model_1.classList.remove("hidden");
        updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.setAttribute("data-update-category", category);
        updatebtn_1 === null || updatebtn_1 === void 0 ? void 0 : updatebtn_1.setAttribute("data-update-index", index);
        if (category == "todo") {
            tasktitle_1.value = todo_1[Number(index)].title;
            taskpriority_1.value = todo_1[Number(index)].priority;
            taskdesc_1.value = todo_1[Number(index)].description;
            taskdate_1.value = todo_1[Number(index)].dueDate;
        }
        else if (category == "progress") {
            tasktitle_1.value = progress_1[Number(index)].title;
            taskpriority_1.value =
                progress_1[Number(index)].priority;
            taskdesc_1.value =
                progress_1[Number(index)].description;
            taskdate_1.value = progress_1[Number(index)].dueDate;
        }
        else if (category == "complete") {
            tasktitle_1.value = complete_1[Number(index)].title;
            taskpriority_1.value =
                complete_1[Number(index)].priority;
            taskdesc_1.value =
                complete_1[Number(index)].description;
            taskdate_1.value = complete_1[Number(index)].dueDate;
        }
    }
}
