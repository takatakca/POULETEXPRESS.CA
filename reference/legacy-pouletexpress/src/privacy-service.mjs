import {recognizeCustomer} from './customer-session.mjs';
export async function createPrivacyRequest(pool,cookie,kind){
 if(!['access','correction','deletion','withdrawal'].includes(kind))throw new Error('Invalid request');
 const id=await recognizeCustomer(pool,cookie);
 if(!id)return null;
 const result=await pool.query('INSERT INTO privacy_requests(customer_id,kind) VALUES($1,$2) RETURNING id',[id,kind]);
 return result.rows[0].id;
}

export async function exportPersonalData(pool,cookie){
 const id=await recognizeCustomer(pool,cookie);
 if(!id)return null;
 const customer=await pool.query('SELECT email,created_at,verified_at FROM customers WHERE id=$1',[id]);
 if(!customer.rowCount)return null;
 const requests=await pool.query('SELECT kind,created_at,resolved_at FROM privacy_requests WHERE customer_id=$1 ORDER BY created_at',[id]);
 const consents=await pool.query('SELECT purpose,granted,changed_at FROM customer_consents WHERE customer_id=$1 ORDER BY purpose',[id]);
 const events=await pool.query('SELECT purpose,granted,created_at FROM customer_consent_events WHERE customer_id=$1 ORDER BY created_at,id',[id]);
 const rectifications=await pool.query('SELECT expires_at FROM customer_email_rectifications WHERE customer_id=$1',[id]);
 const notifications=await pool.query('SELECT notification_type,created_at,delivered_at,attempts FROM privacy_notification_outbox WHERE customer_id=$1 ORDER BY created_at,id',[id]);
 return {customer:customer.rows[0],privacyRequests:requests.rows,consents:consents.rows,consentEvents:events.rows,pendingRectifications:rectifications.rows,securityNotifications:notifications.rows};
}
