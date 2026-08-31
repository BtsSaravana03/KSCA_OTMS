
using System;
using System.Net;
using System.Text;
using System.IO;
using System.Collections;
using System.Collections.Generic;
using System.Security.Cryptography;
using OTMS.Models;
using System.Web.Mvc;
using System.Data;
using Newtonsoft.Json.Linq;
using System.Web;
using Newtonsoft.Json;

namespace OTMS.Controllers
{
    public class VideoAnalystController : Controller
    {
        // GET: VideoAnalyst
        MasterDAL otms = new MasterDAL("OTMS");


        public ActionResult Index()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId))){
                GetB2AuthTokenJSON();
            }
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "12") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult UploadVideo()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "12") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult PreviousUploads()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "12") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult getCampDetails()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM CalendarEvents");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        //public JsonResult videoupload(HttpPostedFile files, string camp, string session, string category,string UID,string Desc)
        //{
        //    string Result = "";
        //    HttpFileCollectionBase file = Request.Files;
        //    try
        //    {
        //        for (int i = 0; i < file.Count; i++)
        //        {
        //            HttpPostedFileBase f = file[i];

        //            string fname;

        //            // Checking for Internet Explorer  
        //            if (Request.Browser.Browser.ToUpper() == "IE" || Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
        //            {
        //                string[] testfiles = f.FileName.Split(new char[] { '\\' });
        //                fname = testfiles[testfiles.Length - 1];
        //            }
        //            else
        //            {
        //                fname = f.FileName;
        //            }
        //            FileInfo f_info = new FileInfo(fname);
        //            DateTime currentDateTime = DateTime.Now;
        //            string formattedDateTime = currentDateTime.ToString("ddmmyyyy_HHmmss");

        //            string VideoName = "_" + camp + "_" + session + "_" + category + "_" + formattedDateTime + f_info.Extension;
        //            var Videourl = "/Videos/" + camp + "/" + session + "/" + VideoName;

        //            var path1 = AppDomain.CurrentDomain.BaseDirectory;
        //            var path2 = Path.GetFullPath(Path.Combine(path1, @"Videos/" + camp));
        //            var path3 = "";
        //            if (!Directory.Exists(path2))
        //            {
        //                path3 = Path.GetFullPath(Path.Combine(path2, session));
        //                Directory.CreateDirectory(path2);
        //                Directory.CreateDirectory(path3);
        //                fname = Path.Combine(Server.MapPath("Videos/" + camp + "/" + session + "/"), VideoName);
        //                f.SaveAs(fname);

        //            }
        //            else
        //            {
        //                path3 = Path.GetFullPath(Path.Combine(path2, session));
        //                if (!Directory.Exists(path3))
        //                {
        //                    Directory.CreateDirectory(path3);
        //                    fname = Path.Combine(path3, VideoName);
        //                    f.SaveAs(fname);
        //                }
        //                else
        //                {
        //                    fname = Path.Combine(Server.MapPath("~/Videos/" + camp + "/" + session + "/"), VideoName);
        //                    f.SaveAs(fname);
        //                }
        //            }

        //            //fname = Path.Combine(Server.MapPath("~/Videos/"), VideoName);
        //            //f.SaveAs(fname);

        //            var query = "";
        //            query = string.Format("Insert into tbl_VideoUploads (CampId,SessionID,VideoCategory,VideoUrl,VideoName,UID,Description) Values (" + camp + "," + session + ",'" + category + "','" + Videourl + "','" + VideoName + "','{0}','{1}')",UID,Desc.Replace("'","''"));
        //            query = query.Replace("''","NULL");
        //            var res2 = otms.ExecuteQuery(query);
        //            if (res2)
        //                Result = "File Uploaded Successfully!";
        //            else
        //                Result = "Upload Failed!";

        //        }
        //        return Json(Result);
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }

        //}
        public JsonResult GetVideos(string UID, string Category, string camp, string session)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataSet();
            try
            {
                //dt = otms.GetDataTable(string.Format("SELECT * FROM TBL_VIDEOUPLOADS where uid='{0}'and Category='{1}' and campid={2} and sessionid={3}", UID, Category, camp, session));
                DataTable dt = otms.GetDataTable(string.Format("EXEC SP_getVideos_byPlayer @UID='{0}',@Campid='{2}',@sessionid='{3}',@category='{1}'", UID, Category, camp, session).Replace("'undefined'","NULL").Replace("'null'","NULL").Replace("''","NULL"));
                //DataTable dt = otms.GetDataTable(string.Format("SELECT TV.*,0 as trim,B.BMColour as WebCode FROM TBL_VIDEOUPLOADS TV left join BookmarkLog B on TV.Videoid=b.Videoid where (uid='{0}'and Category='{1}' and campid={2} and sessionid={3} and isnull(B.Userid,{4})={4} and isnull(b.Type,'Insert')='Insert') ", UID, Category, camp, session,UserId));
                DataTable dt2 = otms.GetDataTable(string.Format("EXEC [SP_WebFormTrimVideo] @CAMPID={0}, @SESSIONID={1},@UID='{2}'", camp, session, UID));
                ds.Tables.Add(dt);
                ds.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public void GetB2AuthTokenJSON()
        {
            JObject jsonObject1;
            var BackBlazeB2 = new BackBlazeB2();
            try
            {
                string applicationKeyId = "00042dceeca9cbf000000001b"; //B2 Cloud Storage Application Key ID
                string applicationKey = "K000NXH9wn/j/GaWHre++RbkHwdJZ48"; //B2 Cloud Storage Application Key

                HttpWebRequest webRequest = (HttpWebRequest)WebRequest.Create("https://api.backblazeb2.com/b2api/v2/b2_authorize_account");

                string credentials = Convert.ToBase64String(Encoding.UTF8.GetBytes(applicationKeyId + ":" + applicationKey));
                webRequest.Headers.Add("Authorization", "Basic " + credentials);

                webRequest.ContentType = "application/json; charset=utf-8";

                WebResponse response = (HttpWebResponse)webRequest.GetResponse();
                string json = new StreamReader(response.GetResponseStream()).ReadToEnd();
                jsonObject1 = JObject.Parse(json);

                BackBlazeB2.apiURL = jsonObject1["apiUrl"].ToString();
                BackBlazeB2.authToken = jsonObject1["authorizationToken"].ToString();
                BackBlazeB2.bucketId = "3442fd2c8ede3c0a899c0b1f";
                HttpWebRequest getUploadURL = (HttpWebRequest)WebRequest.Create(BackBlazeB2.apiURL + "/b2api/v2/b2_get_upload_url?bucketId=" + BackBlazeB2.bucketId);
                getUploadURL.Headers.Add("Authorization", BackBlazeB2.authToken);
                WebResponse uploadURL = (HttpWebResponse)getUploadURL.GetResponse();
                string uploadURLjson = new StreamReader(uploadURL.GetResponseStream()).ReadToEnd();
                JObject jsonObject2 = JObject.Parse(uploadURLjson);
                BackBlazeB2.UploadURL = jsonObject2["uploadUrl"].ToString();
                BackBlazeB2.UploadAuthToken = jsonObject2["authorizationToken"].ToString();
                BackBlazeB2.downloadURL = jsonObject1["downloadUrl"].ToString();
            }
            catch (Exception ex)
            {
                throw ex;
            }
            //return Json(jsonObject1, JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetTestForms()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_MatchFixtures @REPORTID=6");
                ds = otms.GetDataSet(q);
                var json = Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
                json.MaxJsonLength = int.MaxValue;
                return json;

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public JsonResult videoupload(HttpPostedFile files, string camp, string session, string category, string UID, string Displayname,string Category_Player,int view)
        {
           
            string Result = "";
            HttpFileCollectionBase file = Request.Files;
            
            try
            {
                for (int i = 0; i < file.Count; i++)
                {
                    HttpPostedFileBase f = file[i];

                    byte[] fileData = null;
                    using (var binaryReader = new BinaryReader(f.InputStream))
                    {
                        fileData = binaryReader.ReadBytes(f.ContentLength);
                    }
                    string fname;
                    // Checking for Internet Explorer  
                    if (Request.Browser.Browser.ToUpper() == "IE" || Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
                    {
                        string[] testfiles = f.FileName.Split(new char[] { '\\' });
                        fname = testfiles[testfiles.Length - 1];
                    }
                    else
                    {
                        fname = f.FileName;
                    }
                    FileInfo f_info = new FileInfo(fname);
                    DateTime currentDateTime = DateTime.Now;
                    string formattedDateTime = currentDateTime.ToString("ddMMyyyy_HHmmss");
                    byte[] bytes = fileData;
                    SHA1 sha1 = SHA1.Create();
                    byte[] hashData = sha1.ComputeHash(bytes, 0, (int)fname.Length);
                    StringBuilder sb = new StringBuilder();
                    foreach (byte b in hashData)
                    {
                        sb.Append(b.ToString("x2"));
                    }
                    string sha1Str = sb.ToString();
                    string VideoName = camp + "_" + session  + "_" + formattedDateTime + f_info.Extension;
                    System.Net.ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls12;
                    HttpWebRequest PostFile = (HttpWebRequest)WebRequest.Create(BackBlazeB2.UploadURL.ToString());
                    PostFile.Method = "POST";
                    PostFile.Headers.Add("Authorization", BackBlazeB2.UploadAuthToken);
                    PostFile.Headers.Add("X-Bz-File-Name", VideoName);
                    PostFile.Headers.Add("X-Bz-Content-Sha1", "do_not_verify");
                    PostFile.Headers.Add("X-Bz-Info-Author", "unknown");
                    PostFile.Headers.Add("X-Bz-Server-Side-Encryption", "AES256");
                    PostFile.ContentType = "video/mp4";
                    
                    using (var stream = PostFile.GetRequestStream())
                    {
                        stream.Write(bytes, 0, bytes.Length);
                        stream.Close();
                    }
                    WebResponse response = (HttpWebResponse)PostFile.GetResponse();
                    var responseString = new StreamReader(response.GetResponseStream()).ReadToEnd();
                    response.Close();
                    JObject jsonObject = JObject.Parse(responseString);
                    string FileURL = string.Empty;
                    if (!string.IsNullOrWhiteSpace(jsonObject["fileId"].ToString()))
                    {
                        FileURL = BackBlazeB2.downloadURL + "/b2api/v2/b2_download_file_by_id?fileId=" + jsonObject["fileId"].ToString();
                    }
                    var query = "";
                    string TimeInsert = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss:fff");
                    query = string.Format("Insert into tbl_VideoUploads (CampId,SessionID,VideoCategory,VideoUrl,VideoName,UID,DisplayName,category,viewid,UploadedTime) Values (" + camp + "," + session + ",'" + category + "','" + FileURL + "','" + VideoName + "','{0}','{1}','{2}',{3},'{4}')", UID, Displayname, Category_Player,view, TimeInsert);
                    query = query.Replace("''", "NULL");
                    var res2 = otms.ExecuteQuery(query);
                    if (res2)
                        Result = "File Uploaded Successfully!";
                    else
                        Result = "Upload Failed!";

                }
                return Json(Result);
            }
            catch (Exception ex)
            {
                return Json("Upload Failed!");
            }

        }
        public JsonResult BookmarkloadNew(string Videoid,string Color,string trim)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            try
            {
                var query = "";
                query = string.Format("Sp_insert_Bookmark @Videoid ={0},@userid ={1},@BMcolour='{2}',@trim={3}",Videoid, UserId,Color,trim);
                var res = otms.ExecuteQuery(query);
                if (res)
                {
                    Result = "Success";
                }

            }
            catch (Exception ex)
            {
                return Json(null, JsonRequestBehavior.AllowGet);
            }
            return Json(Result, "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
            // return Json(null, JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetBookmarks()
        {
            var dt = new DataTable();
            try
            {
                dt= otms.GetDataTable(string.Format("select ID,Legend,ColorCode from BookMarkMaster where Activeflag=1"));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetBookmarkVideos()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                //dt = otms.GetDataTable(string.Format("SELECT BL.*,TV.VideoUrl,TV.DisplayName FROM BOOKMARKLOG BL JOIN TBL_VIDEOUPLOADS TV ON TV.VIDEOID=BL.VIDEOID WHERE BL.USERID={0}", UserId));
                dt = otms.GetDataTable(string.Format("EXEC SP_GetBookMarks {0}", UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }

        [HttpPost, ValidateInput(false)]
        public JsonResult ShareVideos(string json, string color, string user)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            dynamic Teamarr = JsonConvert.DeserializeObject(json);
            string deletequery = "DELETE from SHARED_VIDEOS where BMCOLOR='" + color + "' and USERID = " + UserId;
            var res = otms.ExecuteQuery(deletequery);
            if (!res)
            {
                return Json(Result, "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
            }
            foreach (dynamic teams in Teamarr)
            {
                int Role = 3;
                try
                {
                    string insertquery = string.Format("Insert INTO SHARED_VIDEOS(VIDEOID,VIDEONAME,USERID,ROLE,BMCOLOR,ASSIGNED)VALUES({0},'{1}',{2},{3},'{4}','{5}')", teams.Videoid, teams.DisplayName, UserId, Role, color, user);
                    var result = otms.ExecuteQuery(insertquery);
                    if (result)
                    {
                        Result = "Success";
                    }
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            return Json(Result, "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }

        public JsonResult RemoveBookmark(string id,string color)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            try
            {
                var res = otms.ExecuteQuery(string.Format("Delete from BookmarkLog where Bmcolour='{0}' and Videoid={1} and USERID={2}", color, id, UserId));
                if (res)
                {
                    Result = "Success";
                }
            }
            catch(Exception ex)
            {
                throw ex;
            }
            return Json(Result, "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult deleteVideoFromUpload(string id)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            try
            {
                var res = otms.ExecuteQuery(string.Format("Delete from BookmarkLog where Videoid={0}",id));
                var res1 = otms.ExecuteQuery(string.Format("Delete from tbl_VideoUploads where Videoid={0}", id));
                if (res && res1)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCoachUsers(string id)
        {
            
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_VIDEOANALYSTMASTER @REPORTID=1,@SESSIONID={0}", id));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getSessions(string campid,string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                //dt = otms.GetDataTable(string.Format("SELECT SM.*,SP.Player_UID,SP.Player_Name AS PlayerName FROM Session_Master SM LEFT JOIN Session_Participants SP ON SM.SessionId=SP.SessionID where SM.camp_id='{0}' and SM.Assign_User LIKE '%'+CONVERT(VARCHAR,'{1}')+'%'", campid,UserId));
                dt = otms.GetDataTable(string.Format("SELECT SP.SessionID, SM.Session_Name FROM Session_Participants SP JOIN Session_Master SM ON SP.SessionID = SM.SessionId WHERE SP.Player_UID = '{0}' AND SM.Camp_ID = {1} GROUP BY SP.SessionID, SM.Session_Name ORDER BY SP.SessionID;",UID,campid));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCamps()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT * FROM Camp_Master WHERE SupportStaff LIKE '%'+CONVERT(VARCHAR,'{0}')+'%'",UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult searchPlayers(string search=null)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT TOP 100 concat(PlayerName,' (',UID,')') as text, UID as id FROM PlayerProfile WHERE (PlayerName LIKE '%{0}%' OR UID LIKE '%{0}%') and UID is not null", search).Replace("undefined",""));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getCampsByPlayer(string UID)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT CP.CampId,CM.Camp_Name FROM Camp_Participants CP JOIN Camp_Master CM ON CM.CampId=CP.CampId WHERE Player_UID='{0}'", UID));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
    }


}