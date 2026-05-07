(function () {
    var sw = document.querySelector('.switcher');
    if (!sw) return;
    var SS = sessionStorage;
    var active = sw.querySelector('a[aria-current="page"]');
    if (!active) return;
    function pos() {
        var r = active.getBoundingClientRect(), pr = sw.getBoundingClientRect();
        return { x: r.left - pr.left, w: r.width };
    }
    function setPos(x, w) {
        sw.style.setProperty('--ind-x', x + 'px');
        sw.style.setProperty('--ind-w', w + 'px');
    }
    var prevX = SS.getItem('sw-x'), prevW = SS.getItem('sw-w');
    if (prevX !== null) {
        sw.classList.add('sw-instant');
        setPos(parseFloat(prevX), parseFloat(prevW));
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                sw.classList.remove('sw-instant');
                var p = pos(); setPos(p.x, p.w);
            });
        });
    } else {
        var p = pos(); setPos(p.x, p.w);
    }
    sw.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
            var p = pos(); SS.setItem('sw-x', p.x); SS.setItem('sw-w', p.w);
        });
    });
    window.addEventListener('resize', function () { var p = pos(); setPos(p.x, p.w); });
})();
