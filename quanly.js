import { startPortal } from './panel.js?v=20261202a';
import { panel as admin, managerPanel as manager } from './admin.js?v=20261202a';
import { panel as seller } from './seller.js?v=20261130a';
import { panel as shipper } from './shipper.js?v=20261130a';

startPortal([admin, manager, seller, shipper]);
