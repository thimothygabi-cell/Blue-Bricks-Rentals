// ==========================================
// FULL PROFESSIONAL FIELD APP SCRIPT
// ==========================================

// ==========================================
// LOGIN PAGE OPEN
// ==========================================

function openAgentLogin() {

  window.location.href =
    "agent-login.html";
}

function openAdminLogin() {

  window.location.href =
    "admin-login.html";
}

// ==========================================
// AGENT LOGIN
// ==========================================

function agentLogin() {

  const name =
    document.getElementById(
      "agentName"
    ).value;

  const password =
    document.getElementById(
      "agentPassword"
    ).value;

  if (
    name.trim() === ""
  ) {

    alert(
      "Enter Your Name"
    );

    return;
  }

  if (
    password === "12345"
  ) {

    localStorage.setItem(
      "agentName",
      name
    );

    window.location.href =
      "agent-dashboard.html";

  } else {

    alert(
      "Wrong Password"
    );
  }
}

// ==========================================
// ADMIN LOGIN
// ==========================================

function adminLogin() {

  const name =
    document.getElementById(
      "adminName"
    ).value;

  const password =
    document.getElementById(
      "adminPassword"
    ).value;

  if (
    name.trim() === ""
  ) {

    alert(
      "Enter Your Name"
    );

    return;
  }

  if (
    password === "12345"
  ) {

    localStorage.setItem(
      "adminName",
      name
    );

    window.location.href =
      "admin-dashboard.html";

  } else {

    alert(
      "Wrong Password"
    );
  }
}

// ==========================================
// DASHBOARD NAME
// ==========================================

window.onload = function () {

  const welcomeName =
    document.getElementById(
      "welcomeName"
    );

  if (welcomeName) {

    welcomeName.innerText =
      localStorage.getItem(
        "agentName"
      ) || "Agent";
  }

  function updateDashboard() {

  const entries =
    JSON.parse(
      localStorage.getItem(
        "entries"
      ) || "[]"
    );

  // TOTAL COUNTS

  const total =
    entries.length;

  document.getElementById(
    "todayEntries"
  ) &&
  (
    document.getElementById(
      "todayEntries"
    ).innerText = total
  );

  document.getElementById(
    "monthEntries"
  ) &&
  (
    document.getElementById(
      "monthEntries"
    ).innerText = total
  );

  document.getElementById(
    "totalEntries"
  ) &&
  (
    document.getElementById(
      "totalEntries"
    ).innerText = total
  );

  document.getElementById(
    "activeDaysCount"
  ) &&
  (
    document.getElementById(
      "activeDaysCount"
    ).innerText =
      localStorage.getItem(
        "activeDays"
      ) || 0
  );

  // =====================================
  // CLASSIFICATION BREAKDOWN
  // =====================================

  let residential = 0;
  let commercial = 0;

  entries.forEach((entry) => {

    if (
      entry.category ===
      "Residential"
    ) {

      residential++;

    } else if (
      entry.category ===
      "Commercial"
    ) {

      commercial++;
    }
  });

  document.getElementById(
    "residentialCount"
  ) &&
  (
    document.getElementById(
      "residentialCount"
    ).innerText = residential
  );

  document.getElementById(
    "commercialCount"
  ) &&
  (
    document.getElementById(
      "commercialCount"
    ).innerText = commercial
  );

  // =====================================
  // LOCALITY COUNT
  // =====================================

  const localityMap = {};

  entries.forEach((entry) => {

    const locality =
      entry.locality || "Unknown";

    if (
      localityMap[locality]
    ) {

      localityMap[locality]++;

    } else {

      localityMap[locality] = 1;
    }
  });

  const localityContainer =
    document.getElementById(
      "localityData"
    );

  if (localityContainer) {

    localityContainer.innerHTML = "";

    for (
      let locality in localityMap
    ) {

      localityContainer.innerHTML += `

        <div class="analytics-row">

          <span>
            ${locality}
          </span>

          <strong>
            ${localityMap[locality]}
          </strong>

        </div>

      `;
    }
  }
}
};

// ==========================================
// BEGIN WORK
// ==========================================

function beginWork() {

  window.location.href =
    "new-entry.html";
}

// ==========================================
// LOGOUT
// ==========================================

function logout() {

  localStorage.removeItem(
    "agentName"
  );

  window.location.href =
    "index.html";
}

// ==========================================
// MARK ATTENDANCE
// ==========================================

function markAttendance() {

  const attendance = {

    agent:
      localStorage.getItem(
        "agentName"
      ),

    date:
      new Date().toLocaleDateString(),

    time:
      new Date().toLocaleTimeString()
  };

  localStorage.setItem(
    "attendance",
    JSON.stringify(attendance)
  );

  localStorage.setItem(
    "activeDays",
    1
  );

  alert(
    "Attendance Marked Successfully"
  );

  updateDashboard();
}

// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

  const entries =
    JSON.parse(
      localStorage.getItem(
        "entries"
      ) || "[]"
    );

  const total =
    entries.length;

  const today =
    entries.length;

  const month =
    entries.length;

  const active =
    localStorage.getItem(
      "activeDays"
    ) || 0;

  const todayBox =
    document.getElementById(
      "todayEntries"
    );

  const monthBox =
    document.getElementById(
      "monthEntries"
    );

  const totalBox =
    document.getElementById(
      "totalEntries"
    );

  const activeBox =
    document.getElementById(
      "activeDaysCount"
    );

  if (todayBox)
    todayBox.innerText = today;

  if (monthBox)
    monthBox.innerText = month;

  if (totalBox)
    totalBox.innerText = total;

  if (activeBox)
    activeBox.innerText = active;

  // CLASSIFICATION

  let residential = 0;
  let commercial = 0;

  entries.forEach((entry) => {

    if (
      entry.category ===
      "Residential"
    ) {

      residential++;

    } else {

      commercial++;
    }
  });

  const resBox =
    document.getElementById(
      "residentialCount"
    );

  const comBox =
    document.getElementById(
      "commercialCount"
    );

  if (resBox)
    resBox.innerText =
      residential;

  if (comBox)
    comBox.innerText =
      commercial;
}

// ==========================================
// PHOTO STORAGE
// ==========================================

// ==========================================
// FINAL FIXED CAMERA + SUBMIT CODE
// ==========================================

let uploadedPhotos = [];

// ==========================================
// OPEN CAMERA
// ==========================================


 function openCamera() {

  const input =
    document.createElement("input");

  input.type = "file";

  input.accept = "image/*";

  // FORCE CAMERA
  input.capture = "environment";

  input.click();

  input.onchange = function (event) {

    const file =
      event.target.files[0];

    if (!file) return;

    const imageURL =
      URL.createObjectURL(file);

    const container =
      document.getElementById(
        "photoPreviewContainer"
      );

    const img =
      document.createElement("img");

    img.src = imageURL;

    img.className =
      "preview-image";

    container.appendChild(img);
  };
}
// ==========================================
// OPEN GALLERY
// ==========================================

function openGallery() {

  const input =
    document.createElement("input");

  input.type = "file";

  input.accept =
    "image/*";

  input.multiple = true;

  input.click();

  input.onchange =
    function (event) {

      const files =
        event.target.files;

      for (
        let i = 0;
        i < files.length;
        i++
      ) {

        addPhotoPreview(
          files[i],
          "Gallery"
        );
      }
    };
}

// ==========================================
// ADD PHOTO PREVIEW
// ==========================================

function addPhotoPreview(
  file,
  label
) {

  uploadedPhotos.push(file);

  const container =
    document.getElementById(
      "photoPreviewContainer"
    );

  const imageURL =
    URL.createObjectURL(file);

  const box =
    document.createElement(
      "div"
    );

  box.className =
    "preview-box";

  box.innerHTML = `

    <div class="remove-image">

      ✖

    </div>

    <img
      src="${imageURL}"
      class="preview-image">

    <p class="preview-label">

      ${label}

    </p>

  `;

  box.querySelector(
    ".remove-image"
  ).onclick = function () {

    box.remove();

    updatePhotoCount();
  };

  container.appendChild(
    box
  );

  updatePhotoCount();
}

// ==========================================
// UPDATE PHOTO COUNT
// ==========================================

function updatePhotoCount() {

  const count =
    document.getElementById(
      "photoCount"
    );

  if (count) {

    count.innerText =

      `${uploadedPhotos.length}/10 photos added`;
  }
}

// ==========================================
// OCR NUMBER EXTRACT
// ==========================================

async function scanNumber() {

  if (
    uploadedPhotos.length === 0
  ) {

    alert(
      "Upload image first"
    );

    return;
  }

  alert(
    "Extracting Number..."
  );

  try {

    const result =
      await Tesseract.recognize(

        uploadedPhotos[0],

        "eng"
      );

    const text =
      result.data.text;

    const number =
      text.match(/\d{10}/);

    if (number) {

      document.getElementById(
        "mobileNumber"
      ).value =
        number[0];

      alert(
        "Number Extracted"
      );

    } else {

      alert(
        "No Number Found"
      );
    }

  } catch {

    alert(
      "OCR Failed"
    );
  }
}

// ==========================================
// GPS
// ==========================================

function captureGPS() {

  navigator.geolocation.getCurrentPosition(

    function (position) {

      const lat =
        position.coords.latitude;

      const lng =
        position.coords.longitude;

      localStorage.setItem(
        "gpsLat",
        lat
      );

      localStorage.setItem(
        "gpsLng",
        lng
      );

      alert(
        "GPS Captured"
      );
    },

    function () {

      alert(
        "Allow GPS Permission"
      );
    }
  );
}

// ==========================================
// SUBMIT ENTRY
// ==========================================
function submitEntry() {

  const ownerName =
    document.getElementById(
      "ownerName"
    )?.value || "N/A";

  const mobile =
    document.getElementById(
      "mobileNumber"
    )?.value || "";

  const locality =
    document.getElementById(
      "locality"
    )?.value || "";

  const category =
    document.getElementById(
      "category"
    )?.value || "";

  const propertyType =
    document.getElementById(
      "propertyType"
    )?.value || "";

  const preference =
    document.getElementById(
      "preference"
    )?.value || "";

  const agent =
    localStorage.getItem(
      "agentName"
    ) || "Agent";

  const now =
    new Date();

  // ENTRY OBJECT

  const entry = {

    ownerName,
    mobile,
    locality,
    category,
    propertyType,
    preference,

    agent,

    date:
      now.toLocaleDateString(),

    time:
      now.toLocaleTimeString(),

    latitude:
      localStorage.getItem(
        "gpsLat"
      ),

    longitude:
      localStorage.getItem(
        "gpsLng"
      )
  };

  // SAVE TO LOCAL STORAGE

  let entries =
    JSON.parse(
      localStorage.getItem(
        "entries"
      ) || "[]"
    );

  entries.push(entry);

  localStorage.setItem(
    "entries",
    JSON.stringify(entries)
  );

  // WHATSAPP MESSAGE

  const message =

`Hello Sir/Madam,

We are from Blue Bricks Rentals.

We noticed your property listing board.

We help property owners get more genuine tenant and buyer leads through professional property promotion and marketing.

If interested, please reply to this message.

Thank You,
Blue Bricks Rentals`;

  // OPEN WHATSAPP

  if (mobile !== "") {

    const whatsappURL =

`https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank"
    );
  }

  // SUCCESS ALERT

  alert(
    "Entry Submitted Successfully"
  );

  // UPDATE DASHBOARD

  updateDashboard();

  // REDIRECT

  setTimeout(() => {

    window.location.href =
      "agent-dashboard.html";

  }, 1000);
}