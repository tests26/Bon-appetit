import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
 
const projectId = ' bon-appetit-f5ba1';
const email = 'mappsg26@gmail.com';
 
initializeApp({
    credential: applicationDefault(),
    projectId,
});
 
try {
    const auth = getAuth();
    const user = await auth.getUserByEmail(email);
 
    await auth.setCustomUserClaims(user.uid, {
        ...user.customClaims,
        admin: true,
    });
 
    const updatedUser = await auth.getUser(user.uid);
 
    console.log('Permiso administrativo asignado correctamente.');
    console.log('Proyecto:', projectId);
    console.log('Correo:', updatedUser.email);
    console.log('UID:', updatedUser.uid);
    console.log('Custom claims:', updatedUser.customClaims);
} catch (error) {
    console.error('Error al asignar el rol:', error.message);
    process.exitCode = 1;
}
