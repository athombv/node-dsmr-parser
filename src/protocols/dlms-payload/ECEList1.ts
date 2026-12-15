import { makeIskraDlmsPayload } from './BaseIskraList.js';

export const DlmsPayloadECEList1 = makeIskraDlmsPayload('ECEList1', {
  '0-0:42.0.0': 'buffer',
  '0-0:96.1.2': 'buffer',
  '1-0:1.7.0': 'number',
  '1-0:2.7.0': 'number',
  '1-0:3.7.0': 'number',
  '1-0:4.7.0': 'number',
  '1-0:32.7.0': 'number',
  '1-0:52.7.0': 'number',
  '1-0:72.7.0': 'number',
  '1-0:31.7.0': 'number',
  '1-0:51.7.0': 'number',
  '1-0:71.7.0': 'number',
  '1-0:21.7.0': 'number',
  '1-0:41.7.0': 'number',
  '1-0:61.7.0': 'number',
  '1-0:22.7.0': 'number',
  '1-0:42.7.0': 'number',
  '1-0:62.7.0': 'number',
});

export const DlmsPayloadECEList1SinglePhase = makeIskraDlmsPayload('ECEList1SinglePhase', {
  '0-0:42.0.0': 'buffer',
  '0-0:96.1.2': 'buffer',
  '1-0:1.7.0': 'number',
  '1-0:2.7.0': 'number',
  '1-0:3.7.0': 'number',
  '1-0:4.7.0': 'number',
  '1-0:32.7.0': 'number',
  '1-0:31.7.0': 'number',
  '1-0:21.7.0': 'number',
  '1-0:22.7.0': 'number',
});
