let notyf;

function getNotifications() {
	if (notyf) return notyf;

	const host = document.createElement('div');
	host.style.cssText = 'position: fixed; inset: 0; z-index: 9999; pointer-events: none;';
	const shadow = host.attachShadow({ mode: 'open' });
	const stylesheet = document.createElement('link');
	stylesheet.rel = 'stylesheet';
	stylesheet.href = chrome.runtime.getURL('css/notyf.min.css');

	notyf = new Notyf({ duration: 1000 });
	shadow.append(stylesheet, notyf.view.container, notyf.view.a11yContainer);
	document.documentElement.append(host);
	return notyf;
}

document.addEventListener('keydown', async (event) => {
	if (
		!(event.metaKey || event.ctrlKey) ||
		event.key.toLowerCase() !== 'c' ||
		event.altKey || event.shiftKey || event.repeat || event.defaultPrevented
	) return;

	// Leave native copy and the caret untouched while editing or selecting text.
	const active = document.activeElement;
	if (
		active?.matches('input, textarea') ||
		active?.isContentEditable ||
		window.getSelection()?.toString()
	) return;

	const link = document.querySelector('a[href]:hover');
	if (!link?.href) return;

	if (!navigator.clipboard?.writeText) {
		getNotifications().error('Clipboard unavailable');
		return;
	}

	event.preventDefault();
	try {
		await navigator.clipboard.writeText(link.href);
	} catch (error) {
		getNotifications().error('Unable to copy link');
		console.error('Unable to copy link', error);
		return;
	}
	getNotifications().success('Link copied');
});
