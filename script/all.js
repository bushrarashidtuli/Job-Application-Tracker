// select all job cards
const allJobs = document.querySelectorAll(".job-card");

// empty state elements
const emptyState = document.getElementById("empty-state");
const emptyStateTitle = document.getElementById("empty-state-title");
const emptyStateMessage = document.getElementById("empty-state-message");

// update job counts
function updateCount() {
  let interviewCount = 0;
  let rejectedCount = 0;

  allJobs.forEach(function (job) {
    const statusBadge = job.querySelector(".status-badge");

    if (statusBadge.innerText === "INTERVIEW") {
      interviewCount++;
    } else if (statusBadge.innerText === "REJECTED") {
      rejectedCount++;
    }
  });

  document.getElementById("total-count").innerText = allJobs.length;
  document.getElementById("interview-count").innerText = interviewCount;
  document.getElementById("rejected-count").innerText = rejectedCount;
}

// show empty state
function showEmptyState(title, message) {
  emptyStateTitle.innerText = title;
  emptyStateMessage.innerText = message;

  emptyState.classList.remove("hidden");
  emptyState.classList.add("flex");
}

// hide empty state
function hideEmptyState() {
  emptyState.classList.add("hidden");
  emptyState.classList.remove("flex");
}

// action buttons
allJobs.forEach(function (job) {
  // interview action button
  const interviewBtn = job.querySelector(".interview-btn");

  interviewBtn.addEventListener("click", function () {
    const statusBadge = job.querySelector(".status-badge");

    statusBadge.innerText = "INTERVIEW";

    statusBadge.classList.remove("text-red-500", "border-red-500");

    statusBadge.classList.add(
      "text-green-600",
      "border",
      "border-green-500",
      "rounded-none",
      "px-3",
      "py-1",
    );

    updateCount();
  });

  // rejected action button
  const rejectedBtn = job.querySelector(".rejected-btn");

  rejectedBtn.addEventListener("click", function () {
    const statusBadge = job.querySelector(".status-badge");

    statusBadge.innerText = "REJECTED";

    statusBadge.classList.remove("text-green-600", "border-green-500");

    statusBadge.classList.add(
      "text-red-500",
      "border",
      "border-red-500",
      "rounded-none",
      "px-3",
      "py-1",
    );

    updateCount();
  });
});

// Interview filter button
const interviewFilterBtn = document.getElementById("interview-filter-btn");

interviewFilterBtn.addEventListener("click", function () {
  let visibleCount = 0;

  allJobs.forEach(function (job) {
    const statusBadge = job.querySelector(".status-badge");

    if (statusBadge.innerText === "INTERVIEW") {
      job.style.display = "block";
      visibleCount++;
    } else {
      job.style.display = "none";
    }
  });

  if (visibleCount === 0) {
    showEmptyState(
      "No Interview Jobs Available",
      "Your interview applications will appear here.",
    );
  } else {
    hideEmptyState();
  }
});

// All button
const allBtn = document.getElementById("all-btn");

allBtn.addEventListener("click", function () {
  allJobs.forEach(function (job) {
    job.style.display = "block";
  });

  hideEmptyState();
});

// Rejected filter button
const rejectedFilterBtn = document.getElementById("rejected-filter-btn");

rejectedFilterBtn.addEventListener("click", function () {
  let visibleCount = 0;

  allJobs.forEach(function (job) {
    const statusBadge = job.querySelector(".status-badge");

    if (statusBadge.innerText === "REJECTED") {
      job.style.display = "block";
      visibleCount++;
    } else {
      job.style.display = "none";
    }
  });

  if (visibleCount === 0) {
    showEmptyState(
      "No Rejected Jobs Available",
      "Your rejected applications will appear here.",
    );
  } else {
    hideEmptyState();
  }
});

// initial count when page loads
updateCount();

// filter button active style
const filterButtons = [allBtn, interviewFilterBtn, rejectedFilterBtn];

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // remove active style from all buttons
    filterButtons.forEach(function (btn) {
      btn.classList.remove("bg-[#3B82F6]", "text-white");
    });

    // add active style to clicked button
    button.classList.add("bg-[#3B82F6]", "text-white");
  });
});
