'use client';
import {useOmanText} from './OmanCommerce';
import {PinLink} from './DeliveryMap';
import {omr} from './delivery';
export default function OrderDeliveryDetails({order}){
 const tr=useOmanText();const pin=order.delivery_lat!=null&&order.delivery_lng!=null?{lat:Number(order.delivery_lat),lng:Number(order.delivery_lng)}:null;
 return <div className="delivery-order-detail">{pin&&<PinLink pin={pin}>{tr('View delivery pin','عرض موقع التوصيل','ഡെലിവറി പിൻ കാണുക')}</PinLink>}{order.delivery_distance_km!=null&&<span>{tr('Straight-line distance','المسافة الخطية','നേർരേഖാ ദൂരം')}: <strong>{Number(order.delivery_distance_km).toFixed(2)} km</strong></span>}<span>{tr('Delivery fee','رسوم التوصيل','ഡെലിവറി നിരക്ക്')}: <strong>{order.delivery_fee_omr==null?tr('To confirm','سيتم التأكيد','സ്ഥിരീകരിക്കും'):omr(order.delivery_fee_omr)}</strong></span>{order.total_omr!=null&&<span>{tr('Total incl. delivery','الإجمالي شاملاً التوصيل','ഡെലിവറി ഉൾപ്പെടെ മൊത്തം')}: <strong>{omr(order.total_omr)}</strong></span>}</div>
}
