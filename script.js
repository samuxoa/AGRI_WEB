function loadPlants() {
  fetch('plant-data.json')
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById('plant-list');
      list.innerHTML = '';
      data.forEach(plant => {
        list.innerHTML += `
          <div>
            <img src="${plant.image}" alt="${plant.name}" />
            <h3>${plant.name}</h3>
            <p>🌡️ তাপমাত্রা: ${plant.temperature}</p>
            <p>💧 আর্দ্রতা: ${plant.humidity}</p>
            <p>🪴 মাটি: ${plant.soil}</p>
            <a href="${plant.insecticide}" target="_blank">🧪 ইনসেক্টিসাইড কিনুন</a>
          </div>
        `;
      });
    });
}

function askBot() {
  const q = document.getElementById('user-question').value.toLowerCase();
  const ans = document.getElementById('bot-answer');

  if (q.includes("tomato")) {
    ans.innerText = "টমেটোর জন্য ২০-২৫°C তাপমাত্রা ও ৬০-৭০% আর্দ্রতা ভালো।";
  } else if (q.includes("potato")) {
    ans.innerText = "আলুর জন্য ১৫-২০°C তাপমাত্রা ও বেলে মাটি ভালো।";
  } else if (q.includes("cucumber")) {
    ans.innerText = "শসা উষ্ণ পরিবেশ ও সুনিষ্কাশিত দোআঁশ মাটিতে ভালো জন্মায়।";
  } else if (q.includes("lettuce")) {
    ans.innerText = "লেটুস শীতল আবহাওয়ায় ১০-২০°C তাপমাত্রায় ভালো জন্মে।";
  } else if (q.includes("carrot")) {
    ans.innerText = "গাজর ঠান্ডা মাটিতে ১৫-২০°C তাপমাত্রায় ভালো জন্মায়।";
  } else {
    ans.innerText = "দুঃখিত, এই বিষয়ে আমার তথ্য নেই।";
  }
}

window.onload = loadPlants;
