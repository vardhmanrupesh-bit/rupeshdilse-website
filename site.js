// Each story carries its go-live time in data-at. It stays hidden until then,
// so the page updates itself on the YouTube schedule.
(function () {
  var now = Date.now();
  var list = document.querySelector('.stories');
  var stories = [].slice.call(list.children);
  var at = function (s) { return Date.parse(s.dataset.at); };
  stories.sort(function (a, b) { return at(b) - at(a); });
  var live = stories.filter(function (s) { return at(s) <= now; });
  stories.forEach(function (s) {
    s.hidden = at(s) > now;
    s.classList.toggle('latest', s === live[0]);
    list.appendChild(s);
  });

  var soon = stories.filter(function (s) { return at(s) > now; }).pop();
  if (soon) {
    var d = new Date(at(soon));
    var day = new Intl.DateTimeFormat('hi-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata', numberingSystem: 'latn' }).format(d);
    var next = document.querySelector('.next');
    next.textContent = 'अगली कहानी: ' + day + ', सुबह 10 बजे';
    next.hidden = false;
  }

  // Nothing loads from YouTube until a visitor presses play.
  list.addEventListener('click', function (e) {
    var a = e.target.closest('a.play');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var box = document.createElement('div');
    box.className = 'play';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.id + '?autoplay=1&rel=0';
    f.title = a.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.appendChild(f);
    a.replaceWith(box);
  });
})();
