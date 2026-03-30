function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
  document.querySelector(".page-content").style.marginLeft = "250px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.querySelector(".page-content").style.marginLeft = "0";
}

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("employee-contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Demo only: this form does not send data to a server.");
      form.reset();
    });
  }

  // Department Distribution functionality
  function updateDepartmentDistribution() {
    var deptContainer = document.querySelector(".dept-stats-container");
    if (!deptContainer) return;

    var tbody = document.getElementById("contacts-table-body");
    if (!tbody) return;

    // Count employees by department
    var deptCounts = {};
    var totalEmployees = 0;
    
    var rows = tbody.querySelectorAll("tr");
    rows.forEach(function(row) {
      var dept = row.dataset.department;
      if (dept) {
        deptCounts[dept] = (deptCounts[dept] || 0) + 1;
        totalEmployees++;
      }
    });

    // Clear existing content
    deptContainer.innerHTML = "";

    // Create department items
    var colors = ["blue", "green", "orange", "red", "purple"];
    var colorIndex = 0;

    Object.keys(deptCounts).forEach(function(dept) {
      var count = deptCounts[dept];
      var percentage = totalEmployees > 0 ? Math.round((count / totalEmployees) * 100) : 0;
      var color = colors[colorIndex % colors.length];
      
      var deptItem = document.createElement("div");
      deptItem.className = "dept-item";
      deptItem.innerHTML = `
        <div class="dept-info">
          <span class="dept-name">${dept}</span>
          <span class="dept-count">${count} Employee${count !== 1 ? 's' : ''}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${color}" style="width: ${percentage}%;"></div>
        </div>
      `;
      
      deptContainer.appendChild(deptItem);
      colorIndex++;
    });
  }

  // Update department distribution on page load
  updateDepartmentDistribution();

  // Search functionality
  var searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", function() {
      var searchTerm = this.value.toLowerCase();
      var rows = document.querySelectorAll("#contacts-table-body tr");
      
      rows.forEach(function(row) {
        var name = row.dataset.name ? row.dataset.name.toLowerCase() : "";
        var email = row.dataset.email ? row.dataset.email.toLowerCase() : "";
        var department = row.dataset.department ? row.dataset.department.toLowerCase() : "";
        var position = row.dataset.position ? row.dataset.position.toLowerCase() : "";
        
        var matches = name.includes(searchTerm) || 
                     email.includes(searchTerm) || 
                     department.includes(searchTerm) || 
                     position.includes(searchTerm);
        
        row.style.display = matches ? "" : "none";
      });
      
      // Update department distribution after filtering
      updateDepartmentDistribution();
    });
  }

  var tbody = document.getElementById("contacts-table-body");
  if (!tbody) return;

  tbody.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-action]");
    if (!btn) return;

    var row = btn.closest("tr");
    if (!row) return;

    var action = btn.getAttribute("data-action");

    if (action === "details") {
      var d = row.dataset;
      alert(
        "Employee details\n\n" +
          "Name: " +
          (d.name || "") +
          "\n" +
          "Email: " +
          (d.email || "") +
          "\n" +
          "Phone: " +
          (d.phone || "") +
          "\n" +
          "Department: " +
          (d.department || "") +
          "\n" +
          "Position: " +
          (d.position || "")
      );
    } else if (action === "edit") {
      alert("Edit");
    } else if (action === "delete") {
      confirm("Are you sure you want to delete?");
    }
  });
});