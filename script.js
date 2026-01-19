async function checkResult() {
  const regNo = document.getElementById("reg").value;
  const sem = document.getElementById("sem").value;
  const session = document.getElementById("session").value;

  if (!regNo) {
    alert("Please enter Registration Number");
    return;
  }

  const name = encodeURIComponent(`B.Tech. ${getSemesterText(sem)} Semester Examination, ${session}`);
  const exam = encodeURIComponent(`November/${session}`);

  const urls = [
    `https://beu-bih.ac.in/result-one?name=${name}&semester=${sem}&session=${session}&regNo=${regNo}&exam_held=${exam}`,
    `https://beu-bih.ac.in/result-two?name=${name}&semester=${sem}&session=${session}&regNo=${regNo}&exam_held=${exam}`,
    `https://beu-bih.ac.in/result-three?name=${name}&semester=${sem}&session=${session}&regNo=${regNo}&exam_held=${exam}`
  ];

  for (let url of urls) {
    try {
      let res = await fetch(url, { method: "GET" });

      if (res.status === 200) {
        window.open(url, "_blank");
        document.getElementById("output").innerHTML = `<p>Opening result...</p>`;
        return;
      }
    } catch (e) {
      // ignore errors
    }
  }

  document.getElementById("output").innerHTML = `<p>No result link working. Try again later.</p>`;
}

function getSemesterText(sem) {
  const map = {
    "I": "1st",
    "II": "2nd",
    "III": "3rd",
    "IV": "4th",
    "V": "5th",
    "VI": "6th",
    "VII": "7th",
    "VIII": "8th"
  };
  return map[sem] || sem;
}
