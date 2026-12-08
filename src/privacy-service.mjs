import {recognizeCustomer} from './customer-session.mjs';
export async function createPrivacyRequest(pool,cookie,kind){
 if(!['access','correction','deletion','withdrawal'].includes(kind))throw new Error('Invalid request');
 const id=await recognizeCustomer(pool,cookie);
 if(!id)return null;
 const result=await pool.query('INSERT INTO privacy_requests(customer_id,kind) VALUES($1,$2) RETURNING id',[id,kind]);
 return result.rows[0].id;
}
