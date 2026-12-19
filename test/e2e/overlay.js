module.exports = async ({ nx, w, check, sleep, waitFor, ui }) => {
  // Regression: closing a menu/suggestion panel must lift the UI layer off the page, or the page stops receiving clicks.
  w.newTab({ url: 'nevix://newtab' });
  await sleep(1200);
  check('overlay starts closed', w.overlay === false);
  await ui(`document.getElementById('menu').click()`);
  await waitFor(() => w.overlay === true, 3000);
  check('menu opens the overlay', w.overlay === true);
  await ui(`document.getElementById('backdrop').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))`);
  await waitFor(() => w.overlay === false, 3000);
  check('closing the menu releases the overlay', w.overlay === false);
  await ui(`document.getElementById('menu').click()`);
  await waitFor(() => w.overlay === true, 3000);
  await ui(`document.querySelector('.menu-item').click()`);
  await waitFor(() => w.overlay === false, 3000);
  check('choosing a menu item releases the overlay', w.overlay === false);
  // hit-testing follows z-order: the active page view must be above the UI view again
  const kids = w.win.contentView.children;
  check('page view is above the UI layer after closing the menu', kids[kids.length - 1] === w.active.view && kids.indexOf(w.ui) < kids.indexOf(w.active.view));
};
