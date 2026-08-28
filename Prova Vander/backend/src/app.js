import {Empresa} from './models/Empresa.js';

const e1 = new Empresa(1, "NexusDB", "2005-8-20T00:00:00",);
const e2 = new Empresa(2, "Filial NexusDBs", "2010-05-20T00:00:00",);


console.log(e1);
console.log(e2);

console.log(e1.perfil());
e1.nome = "NexusDBs";
console.log(e1);
console.log(e2.perfil());
e2.nome = "Filial NexusDBs";
console.log(e2.perfil());

const emp1 = new Empresa(1, "NexusDB", "2005-08-20T00:00:00",);

console.log();
console.log(emp1.perfil());
console.log(emp1);