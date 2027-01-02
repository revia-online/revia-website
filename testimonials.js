(() => {
  "use strict";

  // 新しい体験談は常に配列の先頭に追加し、既存の相対順を維持する。
  const testimonialData = [
    {
      id: "student-tokyo-high-school-1",
      type: "student",
      gender: "female",
      schoolStage: "high-school",
      relationship: null,
      prefecture: "東京都",
      attribute: "高校1年生・女子",
      title: "苦手だった数学で、定期テストの平均点くらいまで取れるようになってきました",
      body: [
        "中学受験では一生懸命勉強して、第1志望に合格することができました。",
        "でも、中学2年生くらいから学校の授業が分からなくなり、特に数学はほとんど何も分からない状態になっていました。",
        "勉強ができない自分がとても嫌で、「なんとかしたい」と思っていたときに原田先生のことを知りました。",
        "お母さんは最初は反対していましたが、一緒に面談を受けてもらい、数学を教えてもらうことになりました。",
        "原田先生は、いろいろな解き方を教えてくれたり、類題を用意してくれたり、定期テストを分析してくれたりして、とても親身になって教えてくれます。",
        "そのおかげで、苦手だった数学でも定期テストで平均点くらいを取れるようになってきました。",
        "先生からは「あくまで目標は大学入試だよ」と言われています。私も同じ気持ちです。",
        "これから大学受験が終わるまで、REVIAで頑張っていきたいと思っています。",
      ],
      year: "current",
      publishedYear: 2026,
    },
    {
      id: "parent-hiroshima-junior-high-3",
      type: "parent",
      gender: "female",
      schoolStage: null,
      relationship: "mother",
      prefecture: "広島県",
      attribute: "中学3年生の保護者",
      title: "受験直前の不安の中、予定通り指導していただけたことが本当にありがたかったです",
      body: [
        "受験直前に決断し、約1か月間の短期で申し込んだ会社が倒産となり、目の前が真っ暗になりました。",
        "そんな中、原田先生から無償で予定通り授業をすると言っていただいたことは、本当にありがたかったです。",
        "本人はもともと勉強をしたくなかったこともあり、最初は「もういい」と言っていました。それでも授業の時間になるとZoomにつないでいたので、親としても安心しました。",
        "勉強のクセがついたかと言えば、受験後は全く勉強しておりません。ただ今回、家族でも先生でも友達でもない方からご指導いただいたことは、息子にとって良い経験になったと思います。",
        "原田先生に教えていただいたことで、これまで「分からないことを分からないままやり過ごしてきた」ということを、本人も認識できたのではないかと感じています。",
        "これからも勉強はついて回ります。今回の経験を、これからに生かしていってくれたらと思います。",
        "ありがとうございました。",
      ],
      year: "pre-opening",
      publishedYear: 2026,
    },
    {
      id: "student-aichi-high-school-3",
      type: "student",
      gender: "female",
      schoolStage: "high-school",
      relationship: null,
      prefecture: "愛知県",
      attribute: "指導当時：高校3年生・女子",
      title: "授業だけでなく、面接対策まで一緒に考えてもらえました",
      body: [
        "以前から塾には通っていましたが、思うように成績が伸びず、家の近くに予備校もなかったため、オンラインで授業を受けることにしました。",
        "最初は原田先生を少し怖そうだと思っていましたが（笑）、授業ではとても一生懸命に教えてくださり、実際はとても優しい先生でした。",
        "教材の問題解説だけではなく、その場で質問をされたり、先生が考えた問題に取り組んだりしたことで、かなり実力がついたと感じています。面接対策でも、私が受ける学部に合わせて質問を考えてくださり、とても助かりました。",
        "先生のおかげで第一志望に合格でき、今は充実した大学生活を送っています。",
        "大学の実験や授業は大変ですが、先生が話してくれた「なぜ勉強するのか」ということを思い出しながら、将来の目標に向かって頑張っていきたいです。",
      ],
      year: "pre-opening",
      publishedYear: 2026,
    },
    {
      id: "student-okayama-junior-high-3",
      type: "student",
      gender: "male",
      schoolStage: "junior-high",
      relationship: null,
      prefecture: "岡山県",
      attribute: "指導当時：中学3年生・男子",
      title: "サッカーと両立しながら、自分の予定に合わせて指導してもらえました",
      body: [
        "小学校からずっとサッカーを頑張ってきて、中学3年生になってもほとんど勉強していなかったので、オンライン家庭教師にお世話になることになりました。",
        "最初の先生とは合わず、先生の変更で教えてくれたのが原田先生でした。遠征や試合があるときも振替をしてくれたり、僕の予定を一生懸命考えてくれたりして、とても助かりました。",
        "たまに雑談でトレーニングの話になると、先生がめちゃくちゃいっぱい教えてくれて、それも楽しかったです！",
        "最後は志望校を下げたので、最初に考えていた学校とは違う高校を受験しました。それでも、原田先生に教えてもらっていなかったら、今の高校にも合格できなかったと思います。",
        "今は学校生活もとても楽しいです。高校でもサッカーを頑張っています！",
      ],
      year: "pre-opening",
      publishedYear: 2026,
    },
  ];

  const testimonialTypeLabels = {
    student: "生徒",
    parent: "保護者",
    adult: "成人",
  };

  const availableIconKeys = new Set([
    "elementary-male",
    "elementary-female",
    "junior-high-male",
    "junior-high-female",
    "high-school-male",
    "high-school-female",
    "university-male",
    "university-female",
    "adult-male",
    "adult-female",
    "parent-male",
    "parent-female",
    "unknown",
  ]);

  const getTestimonialTypeLabel = (type) => testimonialTypeLabels[type] || "体験談";

  const getPersonIconKey = ({ type, gender, schoolStage, relationship }) => {
    if (type === "parent") {
      if (relationship === "father") {
        return "parent-male";
      }

      if (relationship === "mother") {
        return "parent-female";
      }

      const parentKey = `parent-${gender}`;
      return availableIconKeys.has(parentKey) ? parentKey : "unknown";
    }

    if (type === "student") {
      const studentKey = `${schoolStage}-${gender}`;
      return availableIconKeys.has(studentKey) ? studentKey : "unknown";
    }

    if (type === "adult") {
      const adultKey = `${schoolStage === "university" ? "university" : "adult"}-${gender}`;
      return availableIconKeys.has(adultKey) ? adultKey : "unknown";
    }

    return "unknown";
  };

  const formatPrefecture = (prefecture) => {
    const label = String(prefecture || "");
    return label.endsWith("在住") ? label : `${label}在住`;
  };

  const createPersonIcon = (testimonial) => {
    const icon = document.createElement("span");
    const iconKey = getPersonIconKey(testimonial);
    icon.className = `testimonial-person-icon testimonial-person-icon-${testimonial.type}`;
    icon.dataset.iconKey = iconKey;
    icon.setAttribute("aria-hidden", "true");

    const image = document.createElement("img");
    image.src = `assets/testimonials/icons/${iconKey}.png`;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    icon.append(image);
    return icon;
  };

  const createBadge = (text, className) => {
    const badge = document.createElement("span");
    badge.className = `testimonial-badge ${className}`;
    badge.textContent = text;
    return badge;
  };

  const createTestimonialCard = (testimonial, index, total) => {
    const typeLabel = getTestimonialTypeLabel(testimonial.type);
    const card = document.createElement("article");
    card.className = "testimonial-card";
    card.dataset.testimonialId = testimonial.id;
    card.dataset.testimonialYear = testimonial.year;
    card.setAttribute("role", "group");
    card.setAttribute("aria-roledescription", "スライド");
    card.setAttribute("aria-label", `${index + 1} / ${total}：${typeLabel}の体験談`);
    card.hidden = index !== 0;

    const profile = document.createElement("div");
    profile.className = "testimonial-profile";
    profile.append(createPersonIcon(testimonial));

    const profileDetails = document.createElement("div");
    profileDetails.className = "testimonial-profile-details";
    profileDetails.append(
      createBadge(typeLabel, "testimonial-type-badge"),
      createBadge(formatPrefecture(testimonial.prefecture), "testimonial-location-badge")
    );

    const attribute = document.createElement("p");
    attribute.className = "testimonial-attribute";
    attribute.textContent = testimonial.attribute;
    profileDetails.append(attribute);

    const publishedYear = document.createElement("small");
    publishedYear.className = "testimonial-published-year";
    publishedYear.style.fontSize = "0.8rem";
    publishedYear.style.color = "var(--muted)";
    publishedYear.textContent = `掲載年：${testimonial.publishedYear}年`;
    profileDetails.append(publishedYear);
    profile.append(profileDetails);

    const content = document.createElement("div");
    content.className = "testimonial-content";

    const quote = document.createElement("span");
    quote.className = "testimonial-quote";
    quote.setAttribute("aria-hidden", "true");
    quote.textContent = "“";

    const heading = document.createElement("h3");
    heading.textContent = testimonial.title;
    content.append(quote, heading);

    const body = document.createElement("div");
    body.className = "testimonial-body";
    testimonial.body.forEach((paragraphText) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = paragraphText;
      body.append(paragraph);
    });
    const scrollHint = document.createElement("p");
    scrollHint.className = "testimonial-scroll-hint";
    scrollHint.id = `testimonial-scroll-hint-${testimonial.id}`;
    scrollHint.textContent = "枠内をスクロールして続きを読む";
    scrollHint.hidden = true;
    content.append(scrollHint, body);

    card.append(profile, content);
    return { card, body, scrollHint };
  };

  try {
    const carousel = document.querySelector("[data-testimonials-carousel]");
    const stage = carousel?.querySelector("[data-testimonials-stage]");
    const controls = carousel?.querySelector("[data-testimonials-controls]");
    const previousButton = carousel?.querySelector("[data-testimonial-prev]");
    const nextButton = carousel?.querySelector("[data-testimonial-next]");
    const dotsContainer = carousel?.querySelector("[data-testimonial-dots]");
    const position = carousel?.querySelector("[data-testimonial-position]");
    const status = carousel?.querySelector("[data-testimonial-status]");
    const count = document.querySelector("#testimonials-title [data-testimonial-count]");

    if (!carousel || !stage || !controls || !previousButton || !nextButton || !dotsContainer || !status || !testimonialData.length) {
      return;
    }

    const slides = testimonialData.map((testimonial, index) =>
      createTestimonialCard(testimonial, index, testimonialData.length)
    );
    const slideFragment = document.createDocumentFragment();
    slides.forEach(({ card }) => slideFragment.append(card));

    const dotButtons = testimonialData.map((testimonial, index) => {
      const typeLabel = getTestimonialTypeLabel(testimonial.type);
      const button = document.createElement("button");
      button.className = "testimonial-dot";
      button.type = "button";
      button.setAttribute("aria-label", `${index + 1}件目、${typeLabel}の体験談を表示`);
      button.setAttribute("aria-current", index === 0 ? "true" : "false");
      return button;
    });
    const dotsFragment = document.createDocumentFragment();
    dotButtons.forEach((button) => dotsFragment.append(button));

    let currentIndex = -1;
    let touchStartX = 0;
    let touchStartY = 0;

    const updateBodyScroll = () => {
      const { body, scrollHint } = slides[currentIndex];
      const canScroll = body.scrollHeight > body.clientHeight;
      scrollHint.hidden = !canScroll;

      if (canScroll) {
        body.tabIndex = 0;
        body.setAttribute("role", "region");
        body.setAttribute("aria-label", "体験談の本文");
        body.setAttribute("aria-describedby", scrollHint.id);
      } else {
        body.removeAttribute("tabindex");
        body.removeAttribute("role");
        body.removeAttribute("aria-label");
        body.removeAttribute("aria-describedby");
      }
    };

    const showTestimonial = (requestedIndex, announce = true) => {
      const nextIndex = (requestedIndex + slides.length) % slides.length;
      const changed = nextIndex !== currentIndex;
      const restoreFocus = changed && slides[currentIndex]?.card.contains(document.activeElement);
      currentIndex = nextIndex;
      slides.forEach(({ card }, index) => {
        const isCurrent = index === currentIndex;
        card.hidden = !isCurrent;
        card.setAttribute("aria-hidden", String(!isCurrent));
      });
      if (changed) slides[currentIndex].body.scrollTop = 0;
      updateBodyScroll();
      if (restoreFocus) carousel.focus({ preventScroll: true });

      dotButtons.forEach((button, index) => {
        button.setAttribute("aria-current", index === currentIndex ? "true" : "false");
      });

      const positionLabel = `${currentIndex + 1} / ${slides.length}`;
      if (position) position.textContent = positionLabel;

      if (announce) {
        status.textContent = `${positionLabel}　${getTestimonialTypeLabel(testimonialData[currentIndex].type)}の体験談`;
      }
    };

    previousButton.addEventListener("click", () => showTestimonial(currentIndex - 1));
    nextButton.addEventListener("click", () => showTestimonial(currentIndex + 1));
    dotButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTestimonial(index));
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.target.closest(".testimonial-body")) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showTestimonial(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showTestimonial(currentIndex + 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        showTestimonial(0);
      } else if (event.key === "End") {
        event.preventDefault();
        showTestimonial(slides.length - 1);
      }
    });

    stage.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.touches[0];
        touchStartX = touch?.clientX || 0;
        touchStartY = touch?.clientY || 0;
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (event) => {
        const touch = event.changedTouches[0];
        if (!touch) {
          return;
        }

        const distanceX = touch.clientX - touchStartX;
        const distanceY = touch.clientY - touchStartY;
        if (Math.abs(distanceX) < 50 || Math.abs(distanceX) <= Math.abs(distanceY) * 1.2) {
          return;
        }

        showTestimonial(currentIndex + (distanceX < 0 ? 1 : -1));
      },
      { passive: true }
    );

    stage.replaceChildren(slideFragment);
    dotsContainer.replaceChildren(dotsFragment);
    controls.hidden = slides.length < 2;
    if (count) count.textContent = `（${slides.length}件）`;
    carousel.tabIndex = 0;
    carousel.classList.add("is-ready");
    showTestimonial(0, false);

    if ("ResizeObserver" in window) {
      const bodyObserver = new ResizeObserver(updateBodyScroll);
      slides.forEach(({ body }) => bodyObserver.observe(body));
    } else {
      window.addEventListener("resize", updateBodyScroll);
    }
  } catch (error) {
    console.error("体験談カルーセルを初期化できませんでした。", error);
  }
})();

