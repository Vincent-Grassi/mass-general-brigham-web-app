import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';


export interface employeeID {
    employeeID: string;
}


export async function getAllAssignmedTasks() {
    return await axios.get(API_ROUTES.ASSIGNED)
}
