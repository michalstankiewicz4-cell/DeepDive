import { VERSION, BUILD_DATE } from './version.js';
import { mount } from './ui/screens.js';

document.getElementById('version').textContent = `v${VERSION} · ${BUILD_DATE}`;
mount(document.getElementById('app'));
