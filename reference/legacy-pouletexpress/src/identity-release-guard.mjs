// Temporary release boundary pending an approved FoodHub/TAKATAK identity contract.
// The isolated bootstrap integration harness remains available to test existing code.
export function assertStandaloneIdentityInactive(env=process.env){
 if(env.AUTH_ENABLED==='true'||env.PRIVACY_WORKER_ENABLED==='true')throw Error('Local customer activation blocked pending central identity reconciliation');
}
