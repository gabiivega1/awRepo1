import fs from 'fs/promises';
import path from 'path';


async function main() {
  try {
    console.log('Inicio del programa');

    // Traer los datos de la API
    const response = await fetch('https://api.escuelajs.co/api/v1/users');
    const data = await response.json();
    console.log('Usuarios obtenidos:', data.length);

    // Filtrar solo id, name y email
    const filteredUsers = data.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email
    }));

    console.log('Usuarios filtrados:');
    console.log(filteredUsers);

    // Construir la ruta del archivo JSON
    const filePath = path.join(process.cwd(), 'users.json');

    // Guardar los datos filtrados en users.json
    await fs.writeFile(filePath, JSON.stringify(filteredUsers, null, 2));
    console.log(`Archivo guardado correctamente en ${filePath}`);

    // Leer el archivo JSON
    const fileData = await fs.readFile(filePath, 'utf-8');
    const usersFromFile = JSON.parse(fileData);

    console.log('Usuarios leídos desde el archivo:');
    console.log(usersFromFile);

  } catch (error) {
    console.error('Ocurrió un error:', error);
  }
}

main();