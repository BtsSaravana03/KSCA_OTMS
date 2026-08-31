using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using OTMS.Interface;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;
using System.Web.Mvc;
using HttpGetAttribute = System.Web.Http.HttpGetAttribute;
using HttpPostAttribute = System.Web.Http.HttpPostAttribute;

namespace OTMS.Controllers
{
    public class CoachController : Controller
    {
        MasterDAL otms = new MasterDAL("OTMS");
        private readonly string audioUploadUrl = ConfigurationManager.AppSettings["AudioUploadUrl"];

        // GET: Coach
        public ActionResult CoachCalendar()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if ((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)))
            {
                GetB2AuthTokenJSON();
            }
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult LoadForm()
        {
            return View();
        }
        public ActionResult LoadReport()
        {
            return View();
        }
        public ActionResult DailyActivityReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "3" || RoleID == "6" || RoleID == "7" || RoleID == "8" || RoleID == "11" || RoleID == "10"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult CoachComments()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult PreviouslyAnalysed()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult VideoAnnotate()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if ((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)))
            {
                GetB2AuthTokenJSON();
            }
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult VideosPage()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if ((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)))
            {
                GetB2AuthTokenJSON();
            }
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult VideoAnalysis()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if ((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)))
            {
                GetB2AuthTokenJSON();
            }
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult SessionCreation()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            //if ((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)))
            //{
            //    GetB2AuthTokenJSON();
            //}
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult SessionPlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            //if ((!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)))
            //{
            //    GetB2AuthTokenJSON();
            //}
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult CoachInterface()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "3") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CoachReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "3" || RoleID == "10" || RoleID == "11"||RoleID=="2"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult getFormsForUser()
        {
            var ds = new DataTable();
            Userlogin userlogin = new Userlogin();
            string AssignId = userlogin.GetUserTypeId().ToString();
            //string UserId = "1";
            try
            {
                string q = string.Format("SELECT * FROM TBL_FORMS WHERE Assign_To= " + AssignId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getreportNames()
        {
            var ds = new DataTable();
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            if (!string.IsNullOrWhiteSpace(UserId))
            {
                try
                {
                    string q = string.Format("SELECT distinct formid,formname as NAME,createdby FROM Form_desc_Values  where createdby= " + UserId);
                    ds = otms.GetDataTable(q);

                }
                catch (Exception ex)
                {
                    throw ex;
                }
                return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
            }
            else return this.RedirectToAction("Index", "Login");
        }
        public ActionResult getreport(string fid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_GetFormReports " + fid + "," + UserId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getVideoComments(string fid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT CC.*,TU.USERNAME, cast(day(timestamp)as varchar)+'/'+cast(Month(timestamp) as varchar)+'/'+cast(Year(Timestamp) as varchar)+' '+ convert(varchar(10), cast(timestamp as time), 0) as [Time] FROM COACH_VIDEO_COMMENTS CC LEFT JOIN TBL_USER TU on CC.USERID=TU.USERID WHERE CC.VIDEOID = {0}", fid);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult renderReportForm(string fid, string id)
        {
            var ds = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_GetReportTables " + fid + "," + id);
                ds = otms.GetDataSet(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getFormsForRender(string formName)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM Form_desc_Values WHERE createdby= " + UserId + " and formname=" + formName + " order by autoid");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult UploadDataValues(string data)
        {
            dynamic JSON = JsonConvert.DeserializeObject(data);
            //JObject JSON = JObject.Parse(json);
            string Result = "";
            try
            {
                if (JSON.Count > 0)
                {
                    //var textField = new Array();
                    foreach (var val in JSON)
                    {
                        if (val.type == "text")
                        {
                            Console.WriteLine(val.type);
                        }
                    }
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult UploadTextFieldValues(string FormName, string data, string dataVal, int FORMID)
        {
            string Result = "";
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                data = data.Remove(data.Length - 1);
                //var insertquery = "";
                dataVal = dataVal.Remove(dataVal.Length - 1);
                var insertquery2 = "";
                insertquery2 = string.Format("Insert into Form_desc_Values(FormName,createdby,FORMID," + data + ") VALUES('{0}',{1},{2},{3})", FormName, UserId, FORMID, dataVal);
                //insertquery = string.Format("UPDATE Form_desc_Name SET "+ data +" where createdby={0} and formname={1}", UserId, "'" + FormName + "'");
                //insertquery2 = string.Format("UPDATE Form_desc_Values SET " + dataVal + " where createdby={0} and formname={1}", UserId, "'" + FormName + "'");
                //insertquery = insertquery.Replace("'null'", "null");
                //var res = otms.ExecuteQuery(insertquery);
                var res2 = otms.ExecuteQuery(insertquery2);
                if (res2)
                    Result = "Success";
                else
                    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult UploadTextFieldValuesNew(string FormName, string dataVal, int FORMID, string Autoid)
        {
            string Result = "";
            try
            {
                //data = data.Remove(data.Length - 1);
                //var insertquery = "";
                dataVal = dataVal.Remove(dataVal.Length - 1);
                var insertquery2 = "";
                //insertquery2 = string.Format("Insert into Form_desc_Values(FormName,createdby,FORMID," + data + ") VALUES('{0}',{1},{2},{3})", FormName, UserId, FORMID, dataVal);
                //insertquery = string.Format("UPDATE Form_desc_Name SET "+ data +" where createdby={0} and formname={1}", UserId, "'" + FormName + "'");
                insertquery2 = string.Format("UPDATE Form_desc_Values SET " + dataVal + " where Formid={0} and autoid={1}", FORMID, Autoid);
                //insertquery = insertquery.Replace("'null'", "null");
                //var res = otms.ExecuteQuery(insertquery);
                var res2 = otms.ExecuteQuery(insertquery2);
                if (res2)
                    Result = "Success";
                else
                    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        public ActionResult PostVideoComment(string vid, string Comments)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "";
            try
            {
                var insertquery2 = "";
                insertquery2 = string.Format("Insert into COACH_VIDEO_COMMENTS (USERID,COMMENTS,VIDEOID,TIMESTAMP) VALUES({0},'{1}',{2},GETDATE())", UserId, Comments.Replace("'", "''"), vid);
                var res2 = otms.ExecuteQuery(insertquery2);
                if (res2)
                    Result = "Success";
                else
                    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        public ActionResult ShareVideoCoach(string vid, string Comments)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "";
            try
            {
                var insertquery2 = "";
                insertquery2 = string.Format("Insert into COACH_VIDEO_COMMENTS (USERID,COMMENTS,VIDEOID,TIMESTAMP) VALUES({0},'{1}',{2},GETDATE())", UserId, Comments, vid);
                var res2 = otms.ExecuteQuery(insertquery2);
                if (res2)
                    Result = "Success";
                else
                    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult getMatchVids()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM cricket21MatchVideos ");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult getSharedVids()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM SHARED_VIDEOS ");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult saveImageToFolder(string base64, string fName, string fileName, string vid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            string FilePath = string.Empty;
            try
            {
                var path1 = AppDomain.CurrentDomain.BaseDirectory;
                var path2 = Path.GetFullPath(Path.Combine(path1, @"Screenshot/" + fName));
                if (!Directory.Exists(path2))
                {
                    var path3 = Path.GetFullPath(Path.Combine(path2, fileName));
                    Directory.CreateDirectory(path2);
                    FilePath = SaveDataUrlToFile(base64, path3);
                }
                else
                {
                    var path3 = Path.GetFullPath(Path.Combine(path2, fileName));
                    FilePath = SaveDataUrlToFile(base64, path3);
                }
                if (!string.IsNullOrWhiteSpace(FilePath))
                {
                    string insertQuery = string.Format("INSERT INTO SCREENSHOTSINSERT (USERID,PATH,videoid) VALUES({0},'{1}',{2})", UserId, "/Screenshot/" + fName + "/" + fileName, vid);
                    var res = otms.ExecuteQuery(insertQuery);
                    if (res)
                    {
                        Result = "Success";
                    }
                }

            }
            catch (Exception ex)
            {
                Result = "Error";
                //throw ex;

            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetSnapShots(string vid)
        {
            var ds = new DataTable();
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                string q = string.Format("SELECT SI.*,SS.Shared,SC.Comments FROM ScreenshotsInsert SI LEFT JOIN SnapShotShare SS on ss.Photoid=SI.Autoid LEFT JOIN SNAPSHOTCOMMENT SC on SC.PHOTOID=SI.AUTOID where SI.Userid={0} and SI.Videoid={1}", UserId, vid);
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public string SaveDataUrlToFile(string dataUrl, string savePath)
        {
            var matchGroups = Regex.Match(dataUrl, @"^data:((?<type>[\w\/]+))?;base64,(?<data>.+)$").Groups;
            var base64Data = matchGroups["data"].Value;
            var binData = Convert.FromBase64String(base64Data);
            System.IO.File.WriteAllBytes(savePath, binData);
            return savePath;
        }
        public ActionResult renderReportFormNew(string fid)
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("select * from Form_desc_Values where formid =  " + fid + " order by autoid");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetSharedVideosByUid(string UID, string SID)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT SV.VIDEOID,SV.VIDEONAME,TV.VideoUrl,TV.CampId,TV.SessionId,TV.UID FROM SHARED_VIDEOS SV JOIN TBL_VIDEOUPLOADS TV ON SV.VIDEOID=TV.Videoid WHERE TV.UID='{0}' AND SV.Assigned={1} AND Sessionid={2}", UID, UserId, SID);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult ScreenShotShare(string id, string shared)
        {
            string Result = "Error";
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                var q = otms.ExecuteQuery(string.Format("DELETE FROM SnapShotShare where Photoid={0} ", id));
                if (q)
                {
                    var res = otms.ExecuteQuery(string.Format("INSERT INTO SNAPSHOTSHARE(PHOTOID,SHARED) VALUES('{0}','{1}')", id, shared));
                    if (res)
                    {
                        Result = "Success";
                    }
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult SnapShotComment(string id, string comment)
        {
            string Result = "Error";
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                var q = otms.ExecuteQuery(string.Format("DELETE FROM SnapShotComment where Photoid={0} ", id));
                //var q = true;
                if (q)
                {
                    var res = otms.ExecuteQuery(string.Format("INSERT INTO SnapShotComment(PHOTOID,COMMENTS) VALUES('{0}','{1}')", id, comment.Replace("'", "''")));
                    if (res)
                    {
                        Result = "Success";
                    }
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult DeleteSnapShot(int id)
        {
            string Result = "Error";
            try
            {
                var res = otms.ExecuteQuery(string.Format("DELETE FROM SCREENSHOTSINSERT WHERE AUTOID={0}", id));
                if (res)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllCamps()
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT * FROM CAMP_MASTER");
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetAllSession(string campid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataSet ds = new DataSet();
            try
            {
                string Query = string.Format("EXEC Sp_OTMS_APP @REPORTID=6,@USERIDSESSION={0},@CAMPID={1}", UserId, campid);
                ds = otms.GetDataSet(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetSessionFull(string sessionid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable ds = new DataTable();
            try
            {
                string Query = string.Format("EXEC Sp_OTMS_APP @REPORTID=8,@SESSIONID={0}", sessionid);
                ds = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetSessionStaffs(string SessionId)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable ds = new DataTable();
            try
            {
                string Query = string.Format("SELECT SS.*,CASE WHEN TU.FULLNAME IS NULL OR TU.FULLNAME='null' THEN TU.USERNAME ELSE TU.FULLNAME END AS NAME,RM.Name AS ROLE FROM SESSION_SUPPORTSTAFF SS LEFT JOIN TBL_USER TU ON TU.USERID=SS.StaffUsers LEFT JOIN Role_Master RM ON RM.Id=SS.StaffRole WHERE SS.SessionId={0}", SessionId);
                ds = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllSessionPlayers(string SessionId)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC Sp_OTMS_APP @REPORTID=7,@SESSIONID={0}", SessionId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetSessionPlayersInjury(string SessionId)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("Select * from session_participants where sessionid={0}", SessionId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult SaveInjury(string sessionid, string injury, string uid)
        {
            string Result = "Error";
            try
            {
                string Query = string.Format("UPDATE SESSION_PARTICIPANTS SET INJURY='{0}' WHERE SESSIONID={1} AND PLAYER_UID='{2}'", injury, sessionid, uid);
                var res = otms.ExecuteQuery(Query);
                if (res)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult InsertAttendance(string json, string sessionid)
        {
            string Result = "Error";
            try
            {
                var myObjectDT = JsonConvert.DeserializeObject<dynamic>(json);
                var JSON = myObjectDT;
                foreach (var item in myObjectDT)
                {
                    string query = string.Format("UPDATE SESSION_PARTICIPANTS SET ATTENDANCE='{0}' WHERE PLAYER_UID='{1}' AND SESSIONID={2}", item.value, item.uid, sessionid);
                    var res = otms.ExecuteQuery(query);
                    if (!res)
                    {
                        return Json(Result = "Error", JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        Result = "Success";
                    }
                }

            }
            catch (Exception ex)
            {
                throw ex;
                return Json(Result = "Error", JsonRequestBehavior.AllowGet);
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult InsertActivitySessionReport(string json, string sessionid)
        {
            string Result = "Error";
            try
            {
                var myObjectDT = JsonConvert.DeserializeObject<dynamic>(json);
                var JSON = myObjectDT;
                foreach (var item in myObjectDT)
                {
                    string query = string.Format("UPDATE SESSION_PARTICIPANTS SET ACTIVITY='{0}' WHERE PLAYER_UID='{1}' AND SESSIONID={2}", item.value, item.uid, sessionid);
                    var res = otms.ExecuteQuery(query);
                    if (!res)
                    {
                        return Json(Result = "Error", JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        Result = "Success";
                    }
                }

            }
            catch (Exception ex)
            {
                throw ex;
                return Json(Result = ex.ToString(), JsonRequestBehavior.AllowGet);
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult StaffAttendanceInsert(string json, string sessionid)
        {
            string Result = "Error";
            try
            {
                var myObjectDT = JsonConvert.DeserializeObject<dynamic>(json);
                var JSON = myObjectDT;
                foreach (var item in myObjectDT)
                {
                    string query = string.Format("UPDATE SESSION_SUPPORTSTAFF SET ATTENDANCE={0} WHERE STAFFUSERS='{1}' AND SESSIONID={2}", item.value, item.id, sessionid);
                    query = query.Replace("'NULL'", "NULL");
                    var res = otms.ExecuteQuery(query);
                    if (!res)
                    {
                        return Json(Result = "Error", JsonRequestBehavior.AllowGet);
                    }
                    else
                    {
                        Result = "Success";
                    }
                }

            }
            catch (Exception ex)
            {
                throw ex;
                return Json(Result = "Error", JsonRequestBehavior.AllowGet);
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        
        public JsonResult UpdateSessionReport(string Team, string Zone, string Venue, string Age, string Sdate, string Edate, string Batting, string Bowling, string Fielding, string WicketKeeping, string Remarks, string sts, string Sessionid, string Campid,string FitnessTask,string AnyOtherTask,string SessionTiming,string NetsAct, string SkillsAct, string FieldingAct,string FitnessAct, string MatchAct)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            if (string.IsNullOrWhiteSpace(UserId))
            {
                return Json(Result = "Error", JsonRequestBehavior.AllowGet);
            }
            
            try
            {
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string sessionQuery = string.Format("Update SESSION_MASTER set TEAM='{0}',SessionDate='{1}',ReportedTime='{2}',Enddate='{3}',Battingtask='{4}',BowlingTask='{5}',FieldingTask='{6}',WicketKeeperTask='{7}',ReportedBy={8},Remarks='{9}',Status={10},FitnessTask='{12}',AnyOtherTask='{13}',SessionTiming='{14}',Nets='{15}',Skills='{16}',Fielding='{17}',Fitness='{18}',Match='{19}' Where SessionId={11}", Team, Sdate.Replace("T", " "), formattedDateTime, Edate.Replace("T", " "), Batting.Replace("'", "|"), Bowling.Replace("'", "|"), Fielding.Replace("'", "|"), WicketKeeping.Replace("'", "|"), UserId, Remarks.Replace("'","|"), sts, Sessionid,FitnessTask.Replace("'", "|"), AnyOtherTask.Replace("'", "|"), SessionTiming,NetsAct.Replace("'","|"),SkillsAct.Replace("'", "|"), FieldingAct.Replace("'", "|"), FitnessAct.Replace("'", "|"), MatchAct.Replace("'", "|"));
                sessionQuery = sessionQuery.Replace("''", "NULL");
                sessionQuery = sessionQuery.Replace("'undefined'", "NULL");
                sessionQuery = sessionQuery.Replace("|", "''");
                var res = otms.ExecuteQuery(sessionQuery);
                string campQuery = string.Format("UPDATE CAMP_MASTER SET ZONE='{0}',Venue=NULL Where Campid={2}", Zone, Venue, Campid);
                var res2 = otms.ExecuteQuery(campQuery);
                if (res && res2)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
                return Json(Result = "Error", JsonRequestBehavior.AllowGet);
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCampDetails()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("select * from Camp_Master WHERE (SupportStaff LIKE ''+'{0}'+',%' or SupportStaff LIKE ''+'{0}'+'' or SupportStaff LIKE '%,'+'{0}'+',%' or SupportStaff LIKE '%,'+'{0}'+'')", UserId);
                //string q = string.Format("select cm.* from Camp_Master cm left join [DailyActivityReportMaster] a on cm.CampId=a.Campid where (SupportStaff LIKE ''+'{0}'+',%' or SupportStaff LIKE ''+'{0}'+'' or SupportStaff LIKE '%,'+'{0}'+',%' or SupportStaff LIKE '%,'+'{0}'+'') and isNull(a.Status,0) <> 1", UserId);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetZoneDetails()
        {
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("select * from DIVISIONMASTER");
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetActivity(string campid, string date)
        {
            DataTable dt1 = new DataTable();
            DataTable dt2 = new DataTable();
            DataSet ds = new DataSet();
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                string q = (string.Format("SELECT * FROM DAILYACTIVITYREPORTMASTER WHERE CAMPID={0} AND USERID={1} and date='{2}'", campid, UserId, date));
                dt1 = otms.GetDataTable(q);
                if (dt1.Rows.Count > 0)
                {
                    string Id = dt1.Rows[0]["Autoid"].ToString();
                    string q1 = (string.Format("SELECT * FROM DAILYACTIVITY WHERE ID={0}", Id));
                    dt2 = otms.GetDataTable(q1);
                }
                ds.Tables.Add(dt1);
                ds.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult InsertActivity(string campid, string zone, string date, string status, string json)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            try
            {
                string q;
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM DAILYACTIVITYREPORTMASTER WHERE CAMPID={0} AND USERID={1} and date='{2}'", campid, UserId, date));
                if (count == "0")
                {
                    q = string.Format("INSERT INTO DAILYACTIVITYREPORTMASTER (CAMPID,USERID,DATE,ZONE,STATUS,INSERTEDTIME) OUTPUT INSERTED.AUTOID VALUES({0},{1},'{2}',{3},{4},'{5}')", campid, UserId, date, zone, status, formattedDateTime);
                }
                else
                {
                    q = string.Format("UPDATE DAILYACTIVITYREPORTMASTER SET ZONE={0},STATUS={1}  OUTPUT INSERTED.AUTOID WHERE CAMPID={2} AND USERID={3}", zone, status, campid, UserId);
                }
                string Insertedid = otms.GetSingleValue(q);
                var del = otms.ExecuteQuery(string.Format("DELETE FROM DAILYACTIVITY WHERE ID={0}", Insertedid));
                if (!del)
                {
                    return Json("Error", JsonRequestBehavior.AllowGet);
                }
                var myObjectDT = JsonConvert.DeserializeObject<dynamic>(json);
                var JSON = myObjectDT;
                foreach (var item in JSON)
                {
                    string Activity = item.Activity;
                    string query = string.Format("Insert into DailyActivity (id,activity,status) values ({0},'{1}','{2}')", Insertedid, Activity.Replace("'", "''"), item.Status);
                    var res = otms.ExecuteQuery(query);
                    if (!res)
                    {
                        return Json("Error", JsonRequestBehavior.AllowGet);
                    }
                }
                Result = "Success";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        public JsonResult imageUpload1(HttpPostedFileBase[] file1, string Campid, int filecount, string SessionId,string PreviousImg,string webPath)
        {
            var dt = new DataTable();
            string result = "";
            String[] filearray = new String[filecount];
            string ExportUrl = string.Empty;
            if (file1 != null)
            {

                List<string> fileList = new List<string>();
                for (int i = 0; i < filecount; i++)
                {
                    var allowedExtensions = new[] { ".Jpg", ".png", ".jpg", ".jpeg" };
                    var fileName = Path.GetFileName(file1[i].FileName); //getting only file name(ex-ganesh.jpg)  
                    var ext = Path.GetExtension(file1[i].FileName); //getting the extension(ex-.jpg)  
                    if (allowedExtensions.Contains(ext)) //check what type of extension  
                    {
                        string name = Path.GetFileNameWithoutExtension(fileName);
                        string campid = Campid;
                        string sessionid = SessionId;
                        var time = DateTime.Now.ToString("HHmmssffffff");//getting file name without extension  
                        string myfile = campid +"-"+sessionid+ "-" + time+ i + ext; //appending the name with id  
                                                                    // store the file inside ~/project folder(Img)  
                        string path = Path.Combine(Server.MapPath("~/Report/ImageUploads"), myfile);
                        file1[i].SaveAs(path);
                       
                        fileList.Add(webPath+"/Report/ImageUploads/"+ myfile);
                        result = "Success";
                        
                    }
                    else
                    {
                        result = "Failed";
                    }
                }
                filearray = fileList.ToArray();

                StringBuilder builder = new StringBuilder();
                foreach (string value in filearray)
                {
                    builder.Append(value);
                    builder.Append(',');
                }
                String img1url = builder.ToString();
                img1url = img1url.TrimEnd(',');
                if (!string.IsNullOrWhiteSpace(PreviousImg))
                {
                    img1url = PreviousImg +","+ img1url;
                }
                if (result == "Success")
                {
                    string Query = string.Format("UPDATE SESSION_MASTER SET IMGPATH='{0}' WHERE SESSIONID={1}", img1url, SessionId);
                    var res = otms.ExecuteQuery(Query);
                    if (res)
                    {
                        result = "Success";
                    }
                    else
                    {
                        result = "Failed";
                    }
                }
                ExportUrl = img1url;

            }
            else if (!string.IsNullOrWhiteSpace(PreviousImg) && file1 == null)
            {
                string Query = string.Format("UPDATE SESSION_MASTER SET IMGPATH='{0}' WHERE SESSIONID={1}", PreviousImg, SessionId);
                var res = otms.ExecuteQuery(Query);
                if (res)
                {
                    result = "Success";
                }
                else
                {
                    result = "Failed";
                }
                ExportUrl = PreviousImg;
            }
            else
            {
                string Query = string.Format("UPDATE SESSION_MASTER SET IMGPATH=NULL WHERE SESSIONID={0}", SessionId);
                var res = otms.ExecuteQuery(Query);
                if (res)
                {
                    result = "Success";
                }
                else
                {
                    result = "Failed";
                }
            }
            return Json(new { Result = result,url = ExportUrl }, JsonRequestBehavior.AllowGet);
        }
        //public JsonResult UpdateActivity(string sessionid,string uid,string col,string val)
        //{
        //    string Result = "Error";
        //    try
        //    {
        //        string Query = string.Format("UPDATE SESSION_PARTICIPANTS SET {0}='{1}' WHERE SESSIONID={2} and PLAYER_UID='{3}'",col,val.Replace("'","|"),sessionid,uid);
        //        Query = Query.Replace("''", "NULL");
        //        Query = Query.Replace("|", "''");
        //        var res = otms.ExecuteQuery(Query);
        //        if (res)
        //        {
        //            Result = "Success";
        //        }
        //    }
        //    catch(Exception ex)
        //    {
        //        throw ex;
        //    }
        //    return Json(Result, JsonRequestBehavior.AllowGet);
        //}
        public JsonResult SetSessionLock(string session, string sts)
        {
            string Result = "Error";
            try
            {
                string Query = string.Format("UPDATE Session_Master SET STATUS={0} WHERE SESSIONID={1}", sts,session);
                Query = Query.Replace("''", "NULL");
                Query = Query.Replace("|", "''");
                var res = otms.ExecuteQuery(Query);
                if (res)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllAnaysedVideo()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("EXEC CoachMaster @REPORTID=1,@USERID={0}",UserId);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult UpdateVideoStatus(string sts,string id)
        {
            string Result = "Error";
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                string Query = string.Format("UPDATE SHARED_VIDEOS SET STATUS={0} WHERE Videoid={1} and Assigned={2}", sts, id, UserId);
                var res = otms.ExecuteQuery(Query);
                if (res)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetInjuryFlag()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string dt = "false";
            try
            {
                string q = string.Format("SELECT SHOWINJURY FROM TBL_USER WHERE USERID={0}",UserId);
                dt = otms.GetSingleValue(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt, JsonRequestBehavior.AllowGet);
        }
        public JsonResult searchPlayers(string search = null)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format(" SELECT TV.UID as id,pp.PlayerName as text FROM SHARED_VIDEOS SV JOIN TBL_VIDEOUPLOADS TV ON SV.VIDEOID=TV.Videoid JOIN PlayerProfile pp on pp.UID=tv.UID where SV.ASSIGNED={1} and pp.PlayerName LIKE '%{0}%' GROUP by TV.UID,pp.PlayerName ", search, UserId).Replace("undefined", ""));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getCampsByPlayer(string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("  SELECT TV.CampId,cm.Camp_Name FROM SHARED_VIDEOS SV JOIN TBL_VIDEOUPLOADS TV ON SV.VIDEOID=TV.Videoid JOIN Camp_Master cm on cm.CampId=tv.CampId where SV.ASSIGNED={0} and tv.UID='{1}' GROUP by TV.CampId,cm.Camp_Name", UserId,UID));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getSessions(string campid, string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
              dt = otms.GetDataTable(string.Format("SELECT TV.SessionId,sm.Session_Name FROM SHARED_VIDEOS SV JOIN TBL_VIDEOUPLOADS TV ON SV.VIDEOID=TV.Videoid JOIN Session_Master sm on sm.SessionId=tv.SessionId where SV.ASSIGNED={0} and tv.UID='{1}' and TV.CampID='{2}' GROUP by TV.SessionId,sm.Session_Name", UserId,UID, campid));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetVideos(string UID, string camp, string session)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                ds = otms.GetDataTable(string.Format("EXEC SP_GETVIDEOS_COACH @UID='{0}',@Campid='{1}',@sessionid='{2}',@userid='{3}'", UID, camp, session, UserId).Replace("'undefined'", "NULL").Replace("'null'", "NULL").Replace("''", "NULL"));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }


        public JsonResult GetCoachPlayerData()
        {
            DataSet ds = new DataSet();
            try
            {
                string q1 = "SELECT UserId, UserName, Role, AgeCategory FROM TBL_USER WHERE Role = 3 AND Active = 1";
                //string q2 = "SELECT PlayerId, UID, PlayerName, Role, AgeCategory FROM PlayerProfile";
                string q3 = "select *,dbo.[fn_GetPlayerName](PlayerId) as PlayerName from CoachPlayerMapping";

                DataTable dtCoaches = otms.GetDataTable(q1);
                //DataTable dtPlayers = otms.GetDataTable(q2);
                DataTable dtMapping = otms.GetDataTable(q3);

                ds.Tables.Add(dtCoaches);
                ds.Tables[0].TableName = "Coaches";

                //ds.Tables.Add(dtPlayers);
                //ds.Tables[1].TableName = "Players";

                ds.Tables.Add(dtMapping);
                ds.Tables[1].TableName = "Mappings";
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public JsonResult GetCoachAssignedPlayerData()
        {
            DataSet ds = new DataSet();
            try
            {
                string q3 = "select *,dbo.[fn_GetPlayerName](PlayerId) as PlayerName from CoachPlayerMapping";
                DataTable dtMapping = otms.GetDataTable(q3);

                ds.Tables.Add(dtMapping);
                ds.Tables[0].TableName = "Mappings";
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public JsonResult AssignPlayersToCoach(List<CoachPlayerMappingModel> players)
        {
            try
            {
                if (players == null || players.Count == 0)
                    return Json(new { success = false, message = "No players received." });

                foreach (var item in players)
                {
                    string insertQuery = string.Format(@"INSERT INTO CoachPlayerMapping (CoachId, PlayerId,UID, Active) VALUES ({0}, {1}, '{2}',{3})",
                        item.CoachId, item.PlayerId,item.UID, item.Active);

                    otms.ExecuteQuery(insertQuery);
                }

                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        [HttpPost]
        public JsonResult UpdatePlayerStatus(int CoachId, int PlayerId, int Active)
        {
            try
            {
                if ((PlayerId == null || PlayerId == 0) || (CoachId ==  null || CoachId == 0))
                    return Json(new { success = false, message = "No players received." });

                string updateQuery = string.Format(@"Update CoachPlayerMapping set Active = {0} Where CoachId = {1} and PlayerId = {2}", Active, CoachId, PlayerId);
                otms.ExecuteQuery(updateQuery);

                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        [HttpGet]
        public JsonResult SearchforPlayers(string query)
        {
            try
            {
                string sql = @"SELECT PlayerId, UID, PlayerName, Role, AgeCategory FROM PlayerProfile WHERE PlayerName LIKE '" + query + "%'";
                DataTable dt = otms.GetDataTable(sql);

                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { error = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }


        /*****Videoanalysis page method start******/

        [HttpGet]
        public JsonResult GetDashboardmasterdata()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataSet ds = new DataSet();
            DataTable dt = new DataTable();
            int videocount = 0;
            try
            {
                if (UserId != "")
                {
                    string query = "[SP_GetSessionMasterdata_coach]  " + UserId + ",@SessionId=0";
                    ds = otms.GetDataSet(query);

                    //string query = "select *,dbo.[fn_GetPlayerName](PlayerId) as PlayerName,dbo.[fn_GetPlayerRole](PlayerId) as Role from CoachPlayerMapping where CoachId = " + UserId + " and Active = 1";
                    //dt = otms.GetDataTable(query);
                    //ds.Tables.Add(dt);

                    //string query1 = "select * from CoachSessionGroups where CoachId = " + UserId + "";
                    //DataTable dt1 = otms.GetDataTable(query1);
                    //ds.Tables.Add(dt1);

                    //string query2 = "[SP_GetUploadedVideos_coach] @UserId = " + UserId + "";
                    //DataTable dt2 = otms.GetDataTable(query);
                    //ds.Tables.Add(dt2);

                    string query2 = "select Count(*) from VideoUploads where UploadedBy =" + UserId + "";
                    videocount = Convert.ToInt32(otms.GetSingleValue(query2));
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(new { DataSet = ds.ToJson(), Videocount = videocount }, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public JsonResult GetCoachPlayerMapping(int sessionid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataSet ds = new DataSet();
            DataTable dt = new DataTable();
            try
            {
                if (UserId != "")
                {
                    //string query = "select *,dbo.[fn_GetPlayerName](PlayerId) as PlayerName from CoachPlayerMapping where CoachId = " + UserId + " and Active = 1";
                    //dt = otms.GetDataTable(query);
                    //ds.Tables.Add(dt);

                    //string query1 = "select * from CoachSessionGroups where CoachId = " + UserId + "";
                    //DataTable dt1 = otms.GetDataTable(query1);
                    //ds.Tables.Add(dt1);

                    //string getquery = "SELECT UserId, UserName, Role, AgeCategory FROM TBL_USER WHERE Role = 3 AND Active = 1 and UserId <> "+ UserId + "";
                    //DataTable dt2 = otms.GetDataTable(getquery);
                    //ds.Tables.Add(dt2);

                    string query = "[SP_GetSessionMasterdata_coach]  " + UserId + ",@SessionId="+ sessionid + "";
                    ds = otms.GetDataSet(query);
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        
        [HttpGet]
        public JsonResult GetTagsFieldsMaster()
        {
            DataSet ds = new DataSet();
            DataTable dt = new DataTable();
            try
            {
                string query = "select * from ShotConnection";
                dt = otms.GetDataTable(query);
                ds.Tables.Add(dt);

                string query1 = "select * from CreaseMovement";
                DataTable dt1 = otms.GetDataTable(query1);
                ds.Tables.Add(dt1);

                string query2 = "select * from Stroke";
                DataTable dt2 = otms.GetDataTable(query2);
                ds.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public JsonResult getUploadedVideos(int sessionid = 0,string playerid = "")
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                if (UserId != "")
                {
                    //string query = "select *,dbo.fn_GetPlayerName(PlayerId) as PlayerName from VideoUploads left join TagMaster TM on TM.VideoId = Id where UploadedBy =" + UserId + "";
                    string query = "[SP_GetUploadedVideos_coach] @UserId = " + UserId + ",@GroupID = " + sessionid + ",@PlayerId = '" + playerid + "'";
                    dt = otms.GetDataTable(query);
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public JsonResult getcomments(int videoId)
        {
            DataSet ds = new DataSet();
            DataTable dt = new DataTable();
            try
            {
                if (videoId == 0)
                {
                    string query = "select tc.*,t.UserName from TextComments tc left join TBl_User t on t.USERID = tc.UserId";
                    dt = otms.GetDataTable(query);
                    ds.Tables.Add(dt);

                    string query1 = "select ac.*,t.UserName from AudioComments ac left join TBl_User t on t.USERID = ac.UserId";
                    DataTable dt1 = otms.GetDataTable(query1);
                    ds.Tables.Add(dt1);
                }
                else
                {
                    string query = "select tc.*,t.UserName from TextComments tc left join TBl_User t on t.USERID = tc.UserId where tc.videoId = " + videoId + "";
                    dt = otms.GetDataTable(query);
                    ds.Tables.Add(dt);

                    string query1 = "select ac.*,t.UserName from AudioComments ac left join TBl_User t on t.USERID = ac.UserId where ac.videoId = " + videoId + "";
                    DataTable dt1 = otms.GetDataTable(query1);
                    ds.Tables.Add(dt1);

                }
                string query2 = "select * from VideoFrames where videoId = " + videoId + "";
                DataTable dt2 = otms.GetDataTable(query2);
                ds.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public JsonResult GetVideoFrames()
        {
            DataSet ds = new DataSet();
            DataTable dt = new DataTable();
            try
            {
                string query2 = "select * from VideoFrames";
                dt = otms.GetDataTable(query2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public JsonResult GetVideoFramesBYVideoId(int videoId)
        {
            DataSet ds = new DataSet();
            DataTable dt = new DataTable();
            try
            {
                string query2 = "select * from VideoFrames where videoId = " + videoId + "";
                dt = otms.GetDataTable(query2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public JsonResult CreateSessionGroup(string SessionName,string PlayerIds,string sessiondate,string sessiontime)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                string insertQuery = string.Format(@"INSERT INTO CoachSessionGroups (GroupName, CoachId,GroupPlayers,Sessiondate,SessionTime) VALUES ('{0}', {1}, '{2}','{3}','{4}')", SessionName, UserId, PlayerIds, sessiondate,sessiontime);

                otms.ExecuteQuery(insertQuery);
                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        public void GetB2AuthTokenJSON()
        {
            try
            {
                string applicationKeyId = "00042dceeca9cbf000000001b";
                string applicationKey = "K000NXH9wn/j/GaWHre++RbkHwdJZ48";

                // STEP 1: AUTHORIZE ACCOUNT
                HttpWebRequest authRequest = (HttpWebRequest)WebRequest.Create(
                    "https://api.backblazeb2.com/b2api/v2/b2_authorize_account");

                string credentials = Convert.ToBase64String(
                    Encoding.UTF8.GetBytes(applicationKeyId + ":" + applicationKey));

                authRequest.Headers.Add("Authorization", "Basic " + credentials);
                authRequest.ContentType = "application/json";

                WebResponse authResponse = authRequest.GetResponse();
                string authJson = new StreamReader(authResponse.GetResponseStream()).ReadToEnd();
                JObject authObj = JObject.Parse(authJson);

                // STORE AUTH DETAILS
                string apiUrl = authObj["apiUrl"].ToString();
                string authToken = authObj["authorizationToken"].ToString();
                string accountId = authObj["accountId"].ToString();
                string downloadUrl = authObj["downloadUrl"].ToString();


                // STEP 2: GET BUCKET LIST (to fetch BUCKET NAME & ID)
                HttpWebRequest listBucketRequest = (HttpWebRequest)WebRequest.Create(
                    apiUrl + "/b2api/v2/b2_list_buckets");

                listBucketRequest.Method = "POST";
                listBucketRequest.Headers.Add("Authorization", authToken);
                listBucketRequest.ContentType = "application/json; charset=utf-8";

                string bucketRequestBody = "{\"accountId\":\"" + accountId + "\"}";
                using (var streamWriter = new StreamWriter(listBucketRequest.GetRequestStream()))
                {
                    streamWriter.Write(bucketRequestBody);
                }

                WebResponse listBucketResponse = listBucketRequest.GetResponse();
                string bucketJson = new StreamReader(listBucketResponse.GetResponseStream()).ReadToEnd();
                JObject bucketObj = JObject.Parse(bucketJson);

                // Get the FIRST bucket (or loop if needed)
                var bucket = bucketObj["buckets"][0];

                string bucketId = bucket["bucketId"].ToString();
                string bucketName = bucket["bucketName"].ToString();


                // STEP 3: GET UPLOAD URL FOR THIS BUCKET
                HttpWebRequest uploadURLRequest = (HttpWebRequest)WebRequest.Create(
                    apiUrl + "/b2api/v2/b2_get_upload_url?bucketId=" + bucketId);

                uploadURLRequest.Headers.Add("Authorization", authToken);

                WebResponse uploadURLResponse = uploadURLRequest.GetResponse();
                string uploadJson = new StreamReader(uploadURLResponse.GetResponseStream()).ReadToEnd();
                JObject uploadObj = JObject.Parse(uploadJson);

                string uploadUrl = uploadObj["uploadUrl"].ToString();
                string uploadAuthToken = uploadObj["authorizationToken"].ToString();


                // STORE EVERYTHING IN YOUR STATIC CLASS
                BackBlazeB2.apiURL = apiUrl;
                BackBlazeB2.authToken = authToken;
                BackBlazeB2.downloadURL = downloadUrl;

                BackBlazeB2.bucketId = bucketId;
                BackBlazeB2.bucketname = bucketName;

                BackBlazeB2.UploadURL = uploadUrl;
                BackBlazeB2.UploadAuthToken = uploadAuthToken;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        //public void GetB2AuthTokenJSON()
        //{
        //    JObject jsonObject1;
        //    var BackBlazeB2 = new BackBlazeB2();
        //    try
        //    {
        //        string applicationKeyId = "00042dceeca9cbf000000001b"; //B2 Cloud Storage Application Key ID
        //        string applicationKey = "K000NXH9wn/j/GaWHre++RbkHwdJZ48"; //B2 Cloud Storage Application Key

        //        HttpWebRequest webRequest = (HttpWebRequest)WebRequest.Create("https://api.backblazeb2.com/b2api/v2/b2_authorize_account");

        //        string credentials = Convert.ToBase64String(Encoding.UTF8.GetBytes(applicationKeyId + ":" + applicationKey));
        //        webRequest.Headers.Add("Authorization", "Basic " + credentials);

        //        webRequest.ContentType = "application/json; charset=utf-8";

        //        WebResponse response = (HttpWebResponse)webRequest.GetResponse();
        //        string json = new StreamReader(response.GetResponseStream()).ReadToEnd();
        //        jsonObject1 = JObject.Parse(json);

        //        BackBlazeB2.apiURL = jsonObject1["apiUrl"].ToString();
        //        BackBlazeB2.authToken = jsonObject1["authorizationToken"].ToString();
        //        BackBlazeB2.bucketId = "3442fd2c8ede3c0a899c0b1f";
        //        HttpWebRequest getUploadURL = (HttpWebRequest)WebRequest.Create(BackBlazeB2.apiURL + "/b2api/v2/b2_get_upload_url?bucketId=" + BackBlazeB2.bucketId);
        //        getUploadURL.Headers.Add("Authorization", BackBlazeB2.authToken);
        //        WebResponse uploadURL = (HttpWebResponse)getUploadURL.GetResponse();
        //        string uploadURLjson = new StreamReader(uploadURL.GetResponseStream()).ReadToEnd();
        //        JObject jsonObject2 = JObject.Parse(uploadURLjson);
        //        BackBlazeB2.UploadURL = jsonObject2["uploadUrl"].ToString();
        //        BackBlazeB2.UploadAuthToken = jsonObject2["authorizationToken"].ToString();
        //        BackBlazeB2.downloadURL = jsonObject1["downloadUrl"].ToString();
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }
        //    //return Json(jsonObject1, JsonRequestBehavior.AllowGet);
        //}

        [HttpPost]
        public JsonResult videouploadMulti(HttpPostedFileBase files, string DisplayName, string GroupId, string View, string category, string tags)
        {
            string Result = "";
            HttpFileCollectionBase file = Request.Files;
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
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
                    string VideoName = $"{formattedDateTime}{f_info.Extension}";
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

                    // Insert into tbl_VideoUploads ---
                    string TimeInsert = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss.fff");
                    var tagObj = JsonConvert.DeserializeObject<dynamic>(tags);

                    string insertVideo = $@"INSERT INTO VideoUploads (Name, GroupId, [View], VideoUrl, Category, UploadedBy, UploadedDate,StrikerId,BowlerId,StrikerName,BowlerName)
                        OUTPUT INSERTED.ID
                        VALUES ('{DisplayName}', '{GroupId}', '{View}', '{FileURL}','{category}', '{UserId}', '{TimeInsert}','{tagObj.BatterId}','{tagObj.BowlerId}','{tagObj.BatterName}','{tagObj.BowlerName}')";

                    // Execute and get the new VideoId
                    string newVideoId = otms.GetSingleValue(insertVideo);

                    // Insert into TagMaster ---
                    if (!string.IsNullOrEmpty(tags))
                    {
                        string insertTags = $@"
                       INSERT INTO TagMaster (VideoId, BatType, CreaseMoment, Stroke, ShotConnection, Speed, Length, Line, Beehive,Batter,Bowler)
                       OUTPUT INSERTED.AutoId
                       VALUES ('{newVideoId}',
                               '{tagObj.BattingType ?? ""}',
                               '{tagObj.CreaseMoment ?? ""}',
                               '{tagObj.Stroke ?? ""}',
                               '{tagObj.ShotConnection ?? ""}',
                               '{tagObj.Speed ?? ""}',
                               '{tagObj.Length ?? ""}',
                               '{tagObj.Line ?? ""}',
                               '{tagObj.Beehive ?? ""}',
                               '{tagObj.BatterId ?? ""}',
                               '{tagObj.BowlerId ?? ""}')
                    ".Replace("''", "NULL");

                        string tagId = otms.GetSingleValue(insertTags); // Get AutoId from insert

                        // Update tbl_VideoUploads with TagId ---
                        string updateVideo = $"UPDATE VideoUploads SET TagId = {tagId} WHERE ID = {newVideoId}";
                        otms.ExecuteQuery(updateVideo);
                    }

                    Result = "File Uploaded Successfully!";
                }
                return Json(new { success = true, message = Result});
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.ToString() });
            }

        }

        [HttpPost]
        public ActionResult UpdateVideoTags([FromBody] VideoTagUpdateModel model,string type)
        {
            try
            {
                string query = "";
                var res = false;
                if(type == "videos")
                {
                    query = $"UPDATE VideoUploads SET Name = '{model.Name}',[View] = '{model.View}',Category = '{model.Category}' WHERE ID = '{model.VideoId}'";
                    res = otms.ExecuteQuery(query);
                }
                else if(type == "tags")
                {
                    if(otms.GetSingleValue("select count(*) from TagMaster WHERE VideoId = '"+model.VideoId+"'") == "0")
                    {
                        query = $"INSERT INTO TagMaster (VideoId, BatType, CreaseMoment, Stroke, ShotConnection, Speed, Length, Line, Beehive,Batter,Bowler)" +
                            $" VALUES('{model.VideoId}','{model.BatType ?? ""}','{model.CreaseMoment ?? ""}','{model.Stroke ?? ""}','{model.ShotConnection ?? ""}'," +
                            $"'{model.Speed ?? ""}','{model.Length ?? ""}','{model.Line ?? ""}','{model.Beehive ?? ""}','{model.Batter ?? ""}','{model.Bowler ?? ""}')";
                        query = query.Replace("''", "NULL");
                    }
                    else
                    {
                        query = $"UPDATE TagMaster SET BatType = '{model.BatType}',CreaseMoment = '{model.CreaseMoment}',Stroke = '{model.Stroke}',ShotConnection = '{model.ShotConnection}'," +
                        $"Speed = '{model.Speed}', [Length] = '{model.Length}',Line = '{model.Line}',Beehive = '{model.Beehive}',Batter='{model.Batter ?? ""}',Bowler='{model.Bowler ?? ""}' WHERE VideoId = '{model.VideoId}'";
                    }
                    res = otms.ExecuteQuery(query);
                }
                if (res)
                {
                    return Json(new { success = true});
                }
                else
                {
                    return Json(new { success = false});
                }
            }
            catch
            {

            }
            return Json(new { success = false});
        }

        [HttpPost]
        public async Task<JsonResult> SaveComments([System.Web.Http.FromBody] SaveCommentsRequest request)
        {
            if (request == null || request.Comments == null || request.Comments.Count == 0)
                return Json(ApiResponse.Fail("No comments received."), JsonRequestBehavior.AllowGet);

            try
            {
                foreach (var comment in request.Comments)
                {
                    if (comment.Type == "text")
                    {
                        await InsertTextCommentAsync(comment.Id, request.VideoId, comment.FrameId, comment.Content,comment.CommentFor);
                    }
                    else if (comment.Type == "audio" && !string.IsNullOrEmpty(comment.Content))
                    {
                        //string audioUrl = await UploadToB2Async(comment.Content, comment.Type, System.Web.HttpContext.Current.Request);
                        string audioUrl =  UploadAudioAsync(comment.Content, System.Web.HttpContext.Current.Request);
                        if(audioUrl == "" || audioUrl == null)
                        {
                            return Json(ApiResponse.Fail("Audio Url is Empty."), JsonRequestBehavior.AllowGet);
                        }
                        await InsertAudioCommentAsync(request.VideoId, comment.FrameId, audioUrl, comment.Duration, comment.CommentFor);
                    }
                }

                return Json(ApiResponse.Ok("Comments saved successfully."), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error saving comments: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        private Task<bool> InsertTextCommentAsync(int CommentId,int videoId, string frameId, string text,string commentfor)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            if(frameId == null || frameId == "")
            {
                frameId = "NULL";
            }
            text = text.Replace("'", "''"); // Prevent SQL error from quotes
            string insertQuery = "";
            if (CommentId == 0)
            {
                insertQuery = "INSERT INTO TextComments (VideoId, FrameId, UserId, CommentText, CreatedAt,commentfor) " +
                                 "VALUES (" + videoId + ", " + (frameId) + ", " + UserId + ", '" + text + "', GETDATE(),'" + commentfor + "')";
            }
            else if(CommentId > 0)
            {
                var count = Convert.ToInt32(otms.GetSingleValue("SELECT COUNT(*) FROM TextComments WHERE TextCommentId = " + CommentId));
                if (count == 0)
                {
                    insertQuery = "INSERT INTO TextComments (VideoId, FrameId, UserId, CommentText, CreatedAt,commentfor) " +
                                 "VALUES (" + videoId + ", " + (frameId) + ", " + UserId + ", '" + text + "', GETDATE(),'" + commentfor + "')";
                }
                else
                {
                    insertQuery = "UPDATE TextComments set CommentText = '" + text + "',UpdatedAt = GETDATE() where TextCommentId=" + CommentId + "";
                }
            }

            bool result = otms.ExecuteQuery(insertQuery);

            if (!result)
            {
                throw new Exception("Failed to insert text comment into database.");
            }

            return Task.FromResult(true);
        }

        private Task<bool> InsertAudioCommentAsync(int videoId, string frameId, string url, decimal duration,string commentfor)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            if (frameId == null || frameId == "")
            {
                frameId = "NULL";
            }
            string insertQuery = "INSERT INTO AudioComments (VideoId, FrameId, UserId, AudioUrl, Duration, CreatedAt,commentfor) " +
                                 "VALUES (" + videoId + ", " + (frameId) + ", " + UserId + ", '" + url + "', '" + duration + "', GETDATE(),'"+ commentfor + "')";

            bool result = otms.ExecuteQuery(insertQuery);

            if (!result)
            {
                throw new Exception("Failed to insert audio comment into database.");
            }

            return Task.FromResult(true);
        }

        [HttpPost]
        public async Task<JsonResult> DeleteComment(string Type, int CommentId, string fileUrl)
        {
            if (CommentId == 0)
                return Json(ApiResponse.Fail("No comment received."), JsonRequestBehavior.AllowGet);

            try
            {
                string deleteQuery = "";

                if (Type == "text")
                {
                    deleteQuery = "DELETE FROM TextComments WHERE TextCommentId = " + CommentId;
                }
                else if (Type == "audio")
                {
                    deleteQuery = "DELETE FROM AudioComments WHERE AudioCommentId = " + CommentId;
                }

                var result = otms.ExecuteQuery(deleteQuery);

                if (result)
                {
                    return Json(ApiResponse.Ok("Comment deleted successfully."), JsonRequestBehavior.AllowGet);
                }
                else
                    return Json(ApiResponse.Fail("Comment not found."), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error deleting comment: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        public async Task<JsonResult> DeleteFilefrompath(string fileUrl)
        {
            try
            {
                if(fileUrl == "")
                {
                    return Json(ApiResponse.Ok(false), JsonRequestBehavior.AllowGet);
                }

                if (!string.IsNullOrEmpty(fileUrl) && fileUrl.Contains("f000.backblazeb2.com"))
                {
                    var uri = new Uri(fileUrl);
                    var query = HttpUtility.ParseQueryString(uri.Query);
                    string FileId = query["fileId"];
                    string fileName = await GetFileNameFromFileIdAsync(FileId);
                    await DeleteFileAsync(fileName, FileId);
                }
                else
                {
                    DeleteLocalfile(fileUrl, "audio");
                }
                return Json(ApiResponse.Ok(true), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Ok(ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        private bool DeleteLocalfile(string fileUrl, string filetype)
        {
            try
            {
                string localPath = GetLocalAudioPath(fileUrl, filetype);

                if (System.IO.File.Exists(localPath))
                {
                    System.IO.File.Delete(localPath);
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                throw new Exception("Error deleting audio file: " + ex.Message);
            }
        }

        private string GetLocalAudioPath(string fileUrl, string filetype)
        {
            if (string.IsNullOrEmpty(fileUrl))
                throw new ArgumentException("File URL is empty.");

            // Extract the relative path inside your domain
            Uri uri = new Uri(fileUrl);
            string relativePath = uri.AbsolutePath;   // /AMS/Screenshot/frames/frame_video_1_f2.png

            // Convert to local disk path (map virtual path to physical)
            string appRoot = AppDomain.CurrentDomain.BaseDirectory;  // Physical root

            // Remove leading slash
            if (relativePath.StartsWith("/"))
                relativePath = relativePath.Substring(1);            // AMS/Screenshot/frames/file.png

            // Build full local path
            string localPath = Path.Combine(appRoot, relativePath.Replace("/", "\\"));

            return localPath;
        }

        [HttpPost]
        public async Task<JsonResult> DeleteFrameFile()
        {
            var frameId = Convert.ToInt32(Request.Form["frameId"]);
            var frameimageurl = Request.Form["frameimageurl"];

            if (frameId == 0)
                return Json(ApiResponse.Fail("No Frame received."), JsonRequestBehavior.AllowGet);

            try
            {

                otms.ExecuteQuery("DELETE FROM TextComments WHERE FrameId = " + frameId);
                DataTable dt = otms.GetDataTable("SELECT AudioUrl FROM AudioComments WHERE FrameId = " + frameId);

                otms.ExecuteQuery("DELETE FROM AudioComments WHERE FrameId = " + frameId);

                var result = otms.ExecuteQuery("DELETE FROM VideoFrames WHERE FrameId = " + frameId);

                foreach (DataRow row in dt.Rows)
                {
                    string fileUrl = row["AudioUrl"].ToString();

                    if (!string.IsNullOrEmpty(fileUrl))
                    {
                        if (fileUrl.Contains("f000.backblazeb2.com"))
                        {

                            var uri = new Uri(fileUrl);
                            var query = HttpUtility.ParseQueryString(uri.Query);
                            string FileId = query["fileId"];
                            string audiofileName = await GetFileNameFromFileIdAsync(FileId);
                            await DeleteFileAsync(audiofileName, FileId);
                        }
                        else
                            DeleteLocalfile(fileUrl, "audio");
                    }
                }
                if (!result)
                    return Json(ApiResponse.Fail("Frame not found."), JsonRequestBehavior.AllowGet);

                if (!string.IsNullOrEmpty(frameimageurl))
                {
                    if (frameimageurl.Contains("f000.backblazeb2.com"))
                    {

                        var uri = new Uri(frameimageurl);
                        var query = HttpUtility.ParseQueryString(uri.Query);
                        string FileId = query["fileId"];
                        string fileName = await GetFileNameFromFileIdAsync(FileId);

                        await DeleteFileAsync(fileName, FileId);
                    }
                    else
                        DeleteLocalfile(frameimageurl, "frame");
                }

                return Json(ApiResponse.Ok(true), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error deleting frame: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        public static async Task<string> DeleteFileAsync(string fileName, string fileId)
        {
            try
            {
                using (var client = new HttpClient())
                {
                    client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", BackBlazeB2.authToken);

                    var payload = new
                    {
                        fileName = fileName,
                        fileId = fileId
                    };

                    var json = JsonConvert.SerializeObject(payload);
                    var content = new StringContent(json, Encoding.UTF8, "application/json");

                    var response = await client.PostAsync($"{BackBlazeB2.apiURL}/b2api/v2/b2_delete_file_version", content);
                    var result = await response.Content.ReadAsStringAsync();

                    if (!response.IsSuccessStatusCode)
                        throw new Exception($"Error deleting file: {result}");

                    return result; // contains deleted file info (fileName, fileId)
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Exception : " + ex.Message);
            }
        }

        [HttpPost]
        public async Task<JsonResult> UploadFrame(string framebase64, int videoId, string frameTime)
        {
            try
            {
                if (string.IsNullOrEmpty(framebase64))
                    return Json(ApiResponse.Fail("No frame image uploaded."));

                string frameNumQuery = $"SELECT ISNULL(MAX(FrameId) + 1, 1) FROM VideoFrames";
                //string frameNumQuery = $"SELECT ISNULL(count(*) + 1, 1) FROM VideoFrames WHERE VideoId = {videoId}";
                var frameid = Convert.ToInt32(otms.GetSingleValue(frameNumQuery));

                string uploadedFrameUrl = UploadFrameAsync(framebase64, videoId, frameid, System.Web.HttpContext.Current.Request);
                //string uploadedFrameUrl = await UploadToB2Async(framebase64, "frame", System.Web.HttpContext.Current.Request);

                if (string.IsNullOrEmpty(uploadedFrameUrl))
                    return Json(ApiResponse.Fail("Frame upload URL not found."));

                string query = $@"INSERT INTO VideoFrames (VideoId, FrameTime, FrameImageUrl, CreatedAt,Framenum) OUTPUT INSERTED.FrameId 
                                VALUES ({videoId},'{frameTime}', '{uploadedFrameUrl}', GETDATE(),'{frameid}')";

                var frameId = otms.GetSingleValue(query);

                return Json(ApiResponse.Ok(new
                {
                    FrameId = frameId,
                    FrameImageUrl = uploadedFrameUrl
                }));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error uploading frame: " + ex.Message));
            }
        }
        
        [HttpPost]
        public async Task<JsonResult> UploadEditedFrame(string framebase64, string fileurl, int videoId, int framenum)
        {
            try
            {
                string newUrl = UploadFrameAsync(framebase64, videoId, framenum, System.Web.HttpContext.Current.Request);
                //var uri = new Uri(fileurl);
                //var query = System.Web.HttpUtility.ParseQueryString(uri.Query);
                //string fileId = query["fileId"];

                //// 1. Get original file name
                //string fileName = await GetFileNameFromFileIdAsync(fileId);

                //// 3. Upload new version with same fileName
                //string newUrl = "";
                //if (fileName == null)
                //{
                //    newUrl = await UploadToB2Async(framebase64, "frame", System.Web.HttpContext.Current.Request);
                //}
                //else
                //{
                //    newUrl = await UploadNewFrameVersion(framebase64, fileName);
                //}
                if (newUrl != "")
                {
                    otms.ExecuteQuery($"UPDATE VideoFrames SET FrameImageUrl='{newUrl}' WHERE FrameId={framenum}");
                    //await DeleteFileAsync(fileName, fileId);
                }
                return Json(ApiResponse.Ok(newUrl));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error overriding frame: " + ex.Message));
            }
        }


        public async Task<string> UploadNewFrameVersion(string base64, string fileName)
        {
            // Remove prefix if present
            if (base64.StartsWith("data:image"))
                base64 = base64.Substring(base64.IndexOf(",") + 1);

            byte[] fileBytes = Convert.FromBase64String(base64);

            using (HttpClient client = new HttpClient())
            {
                // Required Headers
                client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", BackBlazeB2.UploadAuthToken);
                client.DefaultRequestHeaders.TryAddWithoutValidation("X-Bz-File-Name", fileName);
                client.DefaultRequestHeaders.TryAddWithoutValidation("X-Bz-Content-Sha1", "do_not_verify");

                // Content must have Content-Type attached here
                var content = new ByteArrayContent(fileBytes);
                content.Headers.ContentType = new System.Net.Http.Headers.MediaTypeHeaderValue("image/png");

                // Send upload request
                var response = await client.PostAsync(BackBlazeB2.UploadURL, content);
                string result = await response.Content.ReadAsStringAsync();

                if (!response.IsSuccessStatusCode)
                    throw new Exception("B2 upload failed: " + result);

                dynamic json = JsonConvert.DeserializeObject(result);

                return $"{BackBlazeB2.downloadURL}/b2api/v2/b2_download_file_by_id?fileId={json["fileId"]}";
            }
        }

        private string UploadAudioAsync(string base64Audio, System.Web.HttpRequest request)
        {
            try
            {
                var base64Data = base64Audio.Contains(",") ? base64Audio.Split(',')[1] : base64Audio;
                byte[] bytes = Convert.FromBase64String(base64Data);
                var fileName = "audio_" + DateTime.Now.Ticks + ".mp3";
                string appRoot = AppDomain.CurrentDomain.BaseDirectory;
                string savePath = Path.Combine(appRoot, "audio");
                if (!Directory.Exists(savePath))
                    Directory.CreateDirectory(savePath);

                string fullPath = Path.Combine(savePath, fileName);
                SaveDataUrlToFile(base64Audio, fullPath);
                // Build dynamic URL safely
                string baseUrl = $"{request.Url.Scheme}://{request.Url.Authority}{request.ApplicationPath.TrimEnd('/')}/";
                string relativePath = $"audio/{fileName}";
                string publicUrl = $"{baseUrl}{relativePath}".Replace("\\", "/");

                return publicUrl;
            }
            catch (Exception ex)
            {
                throw new Exception("Audio upload failed: " + ex.Message);
            }
        }

        private string UploadFrameAsync(string base64, int videoId, int frameNum, System.Web.HttpRequest request)
        {
            try
            {
                string fileName = $"frame_video_{videoId}_f{frameNum}.png";

                string appRoot = AppDomain.CurrentDomain.BaseDirectory;
                string savePath = Path.Combine(appRoot, "Screenshot", "frames");

                if (!Directory.Exists(savePath))
                    Directory.CreateDirectory(savePath);

                string fullPath = Path.Combine(savePath, fileName);
                SaveDataUrlToFile(base64, fullPath);

                // Build dynamic URL safely
                string baseUrl = $"{request.Url.Scheme}://{request.Url.Authority}{request.ApplicationPath.TrimEnd('/')}/";
                string relativePath = $"Screenshot/frames/{fileName}";
                string publicUrl = $"{baseUrl}{relativePath}".Replace("\\", "/");

                return publicUrl;
            }
            catch (Exception ex)
            {
                throw new Exception("Error saving frame image: " + ex.Message);
            }
        }

        [HttpPost]
        public ActionResult UploadMultipleFrames()
        {
            try
            {
                if (Request.Form.Count == 0)
                    return Json(ApiResponse.Fail("No frame data received."));

                // 🔹 Build a list of frames from the posted form
                var frames = new List<FrameUploadModel>();

                foreach (string key in Request.Form.Keys)
                {
                    // Format expected: frames[123][frameId], frames[123][videoId], frames[123][framebase64]
                    var match = Regex.Match(key, @"frames\[(\d+)\]\[(.*?)\]");
                    if (match.Success)
                    {
                        var frameIndex = int.Parse(match.Groups[1].Value);
                        var field = match.Groups[2].Value;

                        // Find or create a frame entry
                        var frame = frames.FirstOrDefault(f => f.Index == frameIndex);
                        if (frame == null)
                        {
                            frame = new FrameUploadModel { Index = frameIndex };
                            frames.Add(frame);
                        }

                        // Fill properties
                        switch (field)
                        {
                            case "frameId":
                                frame.FrameId = int.Parse(Request.Form[key]);
                                break;
                            case "videoId":
                                frame.VideoId = int.Parse(Request.Form[key]);
                                break;
                            case "frameTime":
                                frame.FrameTime = Request.Form[key];
                                break;
                            case "framebase64":
                                frame.FrameBase64 = Request.Form[key];
                                break;
                        }
                    }
                }

                if (frames.Count == 0)
                    return Json(ApiResponse.Fail("No valid frames found."));

                var results = new List<object>();

                foreach (var frame in frames)
                {
                    string uploadedFrameUrl;

                    // 🔹 1️⃣ Save the frame image
                    if (string.IsNullOrEmpty(frame.FrameBase64))
                        continue;

                    // Generate frame number (or reuse existing)
                    int frameNum = frame.FrameId > 0
                        ? frame.FrameId
                        : Convert.ToInt32(otms.GetSingleValue(
                            $"SELECT ISNULL(MAX(FrameId) + 1, 1) FROM VideoFrames WHERE VideoId = {frame.VideoId}"
                        ));

                    uploadedFrameUrl = UploadFrameAsync(frame.FrameBase64, frame.VideoId, frameNum, System.Web.HttpContext.Current.Request);

                    // 🔹 2️ Insert or Update record
                    string framecount = otms.GetSingleValue("select count(*) from VideoFrames where VideoId = " + frame.VideoId + " and FrameId = " + frameNum + "");
                    if(framecount == "0")
                    {
                        string sql = $@"INSERT INTO VideoFrames (VideoId, FrameTime, FrameImageUrl, CreatedAt,Framenum) 
                                    OUTPUT INSERTED.FrameId VALUES ({frame.VideoId}, '{frame.FrameTime}', '{uploadedFrameUrl}', GETDATE(),'{frameNum}');";

                        var newFrameId = otms.GetSingleValue(sql);
                        frame.FrameId = Convert.ToInt32(newFrameId);
                    }
                    results.Add(new
                    {
                        frame.FrameId,
                        frame.VideoId,
                        FrameImageUrl = uploadedFrameUrl
                    });
                }

                return Json(ApiResponse.Ok(results));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error uploading frames: " + ex.Message));
            }
        }

        public static async Task<string> GetFileNameFromFileIdAsync(string fileId)
        {
            try
            {
                using (var client = new HttpClient())
                {
                    client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", BackBlazeB2.authToken);

                    var payload = new { fileId = fileId };
                    var json = JsonConvert.SerializeObject(payload);
                    var content = new StringContent(json, Encoding.UTF8, "application/json");

                    var response = await client.PostAsync($"{BackBlazeB2.apiURL}/b2api/v4/b2_get_file_info", content);
                    var result = await response.Content.ReadAsStringAsync();

                    // If API returns 404 (file not found)
                    if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
                    {
                        return null;  // or return "false"
                    }

                    if (!response.IsSuccessStatusCode)
                        throw new Exception($"Error: {result}");

                    dynamic info = JsonConvert.DeserializeObject(result);
                    return info.fileName;
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error getting file info : " + ex.Message);
            }
        }

        public static async Task<string> UploadToB2Async(string base64Data, string fileType, System.Web.HttpRequest request)
        {
            try
            {
                string FileURL = "";
                string fileName = "";
                string contentType = "";
                string b2FileName = "";

                // 🔹 Determine file type & name
                if (fileType.Equals("audio", StringComparison.OrdinalIgnoreCase))
                {
                    fileName = "audio_" + DateTime.Now.Ticks + ".mp3";
                    contentType = "audio/mp3";
                }
                else if (fileType.Equals("frame", StringComparison.OrdinalIgnoreCase))
                {
                    //if (videoId == null)
                    //    throw new Exception("Frame upload requires videoId and frameNum.");

                    //fileName = $"frame_video_{videoId}_f{frameNum}.png";
                    fileName = $"video_frame_" + DateTime.Now.Ticks + ".png";
                    contentType = "image/png";
                }
                else
                {
                    throw new Exception("Invalid fileType. Use 'audio' or 'frame'.");
                }

                // 🔹 Prepare remote folder structure based on domain
                if (request.Url.Authority.Contains('.'))
                {
                    string folder = request.Url.Authority.Split('.')[0];
                    b2FileName = $"{folder}/{fileType}/{fileName}";
                }
                else
                {
                    b2FileName = $"{fileType}/{fileName}";
                }

                // 🔹 Decode Base64
                var base64Content = base64Data.Contains(",") ? base64Data.Split(',')[1] : base64Data;
                byte[] bytes = Convert.FromBase64String(base64Content);

                // 🔹 Compute SHA1 hash (required by B2)
                string sha1Str;
                using (SHA1 sha1 = SHA1.Create())
                {
                    byte[] hashData = sha1.ComputeHash(bytes, 0, bytes.Length);
                    sha1Str = BitConverter.ToString(hashData).Replace("-", "").ToLower();
                }

                // 🔹 Send to Backblaze
                System.Net.ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls12;

                HttpWebRequest uploadRequest = (HttpWebRequest)WebRequest.Create(BackBlazeB2.UploadURL);
                uploadRequest.Method = "POST";
                uploadRequest.Headers.Add("Authorization", BackBlazeB2.UploadAuthToken);
                uploadRequest.Headers.Add("X-Bz-File-Name", b2FileName);
                uploadRequest.Headers.Add("X-Bz-Content-Sha1", sha1Str);
                uploadRequest.Headers.Add("X-Bz-Info-Author", "system");
                uploadRequest.Headers.Add("X-Bz-Server-Side-Encryption", "AES256");
                uploadRequest.ContentType = contentType;

                // 🔹 Write bytes to stream
                using (var stream = await uploadRequest.GetRequestStreamAsync())
                {
                    await stream.WriteAsync(bytes, 0, bytes.Length);
                }

                // 🔹 Read Backblaze response
                using (var response = (HttpWebResponse)await uploadRequest.GetResponseAsync())
                using (var reader = new StreamReader(response.GetResponseStream()))
                {
                    string responseText = await reader.ReadToEndAsync();
                    JObject json = JObject.Parse(responseText);

                    if (!string.IsNullOrWhiteSpace(json["fileId"]?.ToString()))
                    {
                        FileURL = $"{BackBlazeB2.downloadURL}/b2api/v2/b2_download_file_by_id?fileId={json["fileId"]}";
                    }
                    else
                    {
                        throw new Exception("Upload failed — no fileId returned from Backblaze.");
                    }
                }

                return FileURL;
            }
            catch (Exception ex)
            {
                throw new Exception($"Upload to Backblaze failed: {ex.Message}");
            }
        }

        [HttpPost]
        public JsonResult ShareVideotoPlayer(List<ShareVideoRequest> req)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();

            try
            {
                if (req == null || req.Count == 0)
                    return Json(new { success = false, message = "No Shares received." });

                foreach (var item in req)
                {
                    string insertQuery = string.Format(@"INSERT INTO VideoShares (VideoId, Shared_By, Shared_To, SharedOn, IsPlayer, IsCoach) 
                    VALUES ({0}, {1}, {2}, GETDATE(), {3}, {4})",item.VideoId, UserId, item.Shared_To, item.IsPlayer, item.IsCoach);

                    otms.ExecuteQuery(insertQuery);
                }

                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }
        /*****Videoanalysis page method end******/
    }
}