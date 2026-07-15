import request from "@/utils/request.js";

export function listkbs() {
  return request({
    url: "/knowledge_base/list_knowledge_bases"
  })
}

export function createkb(data) {
  return request({
    url: "/knowledge_base/create_knowledge_base",
    method: "post",
    data
  })
}

export function listFilesByKBName(knowledge_base_name) {
  return request({
    url: "/knowledge_base/list_files",
    method: "get",
    params: {knowledge_base_name}
  })
}

export function deletekb(data) {
  return request({
    url: "/knowledge_base/delete_knowledge_base",
    method: "post",
    data
  })
}

export function uploadDocsToKB(formdata) {
  return request({
    url: "/knowledge_base/upload_docs",
    method: "post",
    data: formdata,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  })
}

export function downloadDoc(params) {
  return request({
    url: "/knowledge_base/download_doc",
    method: "get",
    params,
    responseType: 'blob'
  })
}

export function deleteDocs(data) {
  return request({
    url: "/knowledge_base/delete_docs",
    method: "post",
    data
  })
}
