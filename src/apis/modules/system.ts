import { post } from '@/apis/server'
import { Department, Menu, ResultTable, Role, User } from '@/apis/interface/system'
export const getUserList = (data: object) => {
  return post<ResultTable<User>>('/user/list', { ...data })
}

export const deleteUser = (id: number) => {
  return post('/user/delete', { id })
}

export const addUser = (data: object) => {
  return post('/user/add', { ...data })
}

export const editUser = (data: object) => {
  return post('/user/update', { ...data })
}

export const getRolesAll = () => {
  return post<Role[]>('/role/listAll')
}

export const getRoleList = (data: object) => {
  return post<ResultTable<Role>>('/role/list', { ...data })
}

export const deleteRole = (id: number) => {
  return post('/role/delete', { id })
}

export const addRole = (data: object) => {
  return post('/role/add', { ...data })
}

export const editRole = (data: object) => {
  return post('/role/update', { ...data })
}

export const getRoleMenus = (roleId: number) => {
  return post<number[]>('/role/useMenus', { roleId })
}

export const getMenusAll = () => {
  return post<Menu[]>('/menu/listAll')
}

export const getMenuList = (data: object) => {
  return post<Menu[]>('/menu/list', { ...data })
}

export const deleteMenu = (id: number) => {
  return post('/menu/delete', { id })
}

export const addMenu = (data: object) => {
  return post('/menu/add', { ...data })
}

export const editMenu = (data: object) => {
  return post('/menu/update', { ...data })
}

export const getDepartmentsAll = () => {
  return post<Department[]>('/department/listAll')
}

export const deleteDept = (id: number) => {
  return post('/department/delete', { id })
}

export const addDept = (data: object) => {
  return post('/department/add', { ...data })
}

export const editDept = (data: object) => {
  return post('/department/update', { ...data })
}
