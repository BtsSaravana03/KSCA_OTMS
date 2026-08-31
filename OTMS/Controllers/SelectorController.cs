using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers
{
    public class SelectorController : Controller
    {
        // GET: Selector
        MasterDAL otms = new MasterDAL("OTMS");
        public ActionResult SelectorInterface()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "5" || RoleID == "6" || RoleID == "7" || RoleID == "8"))
            {
                return View();
            }
            else if (RoleID == "2")
            {
                return RedirectToAction("AllCategory", "Admin");
            }
            else if (RoleID == "3")
            {
                return RedirectToAction("CoachCalendar", "Coach");
            }
            else if (RoleID == "4")
            {
                return RedirectToAction("PlayerDetails", "Player");
            }
            else return RedirectToAction("Index", "Login");

        }
        public ActionResult CategoryWisePlayer()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "5" || RoleID == "6" || RoleID == "7" || RoleID == "8" || RoleID == "9"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        
        public ActionResult PlayerInterface()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "7" || RoleID == "8"||RoleID=="2"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult SelectorFeedback()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "7" || RoleID == "8"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }

        public ActionResult PlayerProfile(string view=null)
        {
            if (view == "mobile")
            {
                return View();
            }
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult EvaluatePlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult GetForms()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult ViewPlayers(string view=null)
        {
            if (view == "mobile")
            {
                return View();
            }
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult PlayerDetails()
        {
            return View();
        }
        public ActionResult ComparePlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult FavoritesList()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId)) && (RoleID == "6" || RoleID == "5" || RoleID == "7") ? (ActionResult)this.View() : this.RedirectToAction("Index", "Login");
        }
        public ActionResult SelectorCategories()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)) || (RoleID == "7") || (RoleID == "8") ? (ActionResult)this.View() : this.RedirectToAction("Index", "Login");
        }
        public ActionResult SelectorProfile(string uid)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataSet();
            var dt1 = new DataTable();
            var dt2 = new DataTable();
            var dt3 = new DataTable();
            try
            {
                ViewBag.Name = otms.GetSingleValue("Select fullname from tbl_user where userid =" + uid);
                ViewBag.Role = otms.GetSingleValue("SELECT Name FROM TBL_USER JOIN Role_Master on Id = ROLE where USERID = " + uid);
                dt1 = otms.GetDataTable("SELECT A.*,C.Name AS COMPNAME FROM Assign_Fixtures A JOIN Competition C ON  A.Competitionid = C.CompId WHERE MatchDate <= GETDATE() AND A.Aassigned_To =" + uid);
                dt2 = otms.GetDataTable("SELECT A.*,C.Name AS COMPNAME FROM Assign_Fixtures A JOIN Competition C ON  A.Competitionid = C.CompId WHERE MatchDate > GETDATE() AND A.Aassigned_To =" + uid);
                //dt3 = otms.GetDataTable("SELECT A.AUTOID,A.Matchid,A.MatchName,A.MatchDate,a.Aassigned_To as assignid,U.FULLNAME,a.Role as roleid,A.MatchTime,A.Ground,R.Name AS ROLE,U.USERNAME AS ASSIGNEDTO, U.FULLNAME AS ASSIGNEDTO_FN,C.Name AS COMPNAME,(SELECT COUNT(*) FROM Form_desc_Values WHERE MATCHID = A.Matchid AND Createdby = A.Aassigned_To) AS FORMCOUNT,(SELECT  CONVERT(VARCHAR,MAX(SUBMITTEDTIME),0) FROM Form_desc_Values WHERE MATCHID = A.Matchid AND Createdby = A.Aassigned_To) AS LASTSUBMITTED FROM Assign_Fixtures A JOIN Role_Master R ON R.Id = A.Role JOIN TBL_USER U ON U.USERID = A.Aassigned_To JOIN Competition C ON C.CompId = A.Competitionid WHERE a.Aassigned_To=" + uid);
                dt3 = otms.GetDataTable("select KSCA_ID,Max(Form_Desc_V1)PlayerName,Count(Createdby)[Count] ,max(V.Createdby) as Created_by,Max(F.MatchName)MatchName,Max(C.Name)CompName from Form_desc_Values V left join Assign_Fixtures F on F.Matchid =V.MatchID left Join Competition C on c.CompId=F.Competitionid where Createdby=" + uid + " GROUP by KSCA_ID");
                ds.Tables.Add(dt1);
                ds.Tables.Add(dt2);
                ds.Tables.Add(dt3);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return (!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)) || (RoleID == "7") || (RoleID == "8") ? (ActionResult)this.View(ds) : this.RedirectToAction("Index", "Login");
        }
        public ActionResult PlayerForms(string uid,string sid)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            ViewBag.SID = sid;
            try
            {
                if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "5" || RoleID == "6" || RoleID == "7" || RoleID == "8" || RoleID == "9"))
                {
                    dt = otms.GetDataTable(string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName FROM Form_desc_Values where Createdby={0} and KSCA_ID='{1}'",sid,uid));
                    return View(dt);
                }
                else
                {
                    return RedirectToAction("Index", "Login");
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }
            
           
        }
        public ActionResult PlayerFormsCategory(string uid, string t,string fid=null)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "5" || RoleID == "6" || RoleID == "7" || RoleID == "8" || RoleID == "9" || RoleID == "2"))
                {
                    if(t == "Batting")
                    {
                        dt = otms.GetDataTable(string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName,TBL_USER.USERNAME as EvaluatedBy FROM Form_desc_Values JOIN TBL_USER on Createdby=TBL_USER.USERID where KSCA_ID='{0}' and FORMID=11", uid));
                    }
                    else if(t == "Bowling")
                    {
                        dt = otms.GetDataTable(string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName,TBL_USER.USERNAME as EvaluatedBy FROM Form_desc_Values JOIN TBL_USER on Createdby=TBL_USER.USERID where KSCA_ID='{0}' and FORMID in (13,17)", uid));
                    }
                    else if (t == "Wk")
                    {
                        dt = otms.GetDataTable(string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName,TBL_USER.USERNAME as EvaluatedBy FROM Form_desc_Values JOIN TBL_USER on Createdby=TBL_USER.USERID where KSCA_ID='{0}' and FORMID in (15)", uid));
                    }
                    else if (!string.IsNullOrWhiteSpace(fid))
                    {
                        dt = otms.GetDataTable(string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName,TBL_USER.USERNAME as EvaluatedBy FROM Form_desc_Values JOIN TBL_USER on Createdby=TBL_USER.USERID where KSCA_ID='{0}' and category='CounsellingEvaluation' and ShowStatus=0 and createdby={1}", uid,UserId));
                    }
                    else
                    {
                        dt = otms.GetDataTable(string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName,TBL_USER.USERNAME as EvaluatedBy FROM Form_desc_Values JOIN TBL_USER on Createdby=TBL_USER.USERID where KSCA_ID='{0}'", uid));
                    }
                    return View(dt);
                }
                else
                {
                    return RedirectToAction("Index", "Login");
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }


        }
        public ActionResult ViewForms(string aid, string fid)
        {
            ViewBag.FormName = otms.GetSingleValue("SELECT NAME FROM TBL_FORMS WHERE AUTOID=" + fid);
            return View();
        }
        public ActionResult getFormsForUser(string category)
        {
            var ds = new DataTable();
            Userlogin userlogin = new Userlogin();
            string AssignId = userlogin.GetUserTypeId().ToString();
            //string UserId = "1";
            try
            {
                if (!string.IsNullOrWhiteSpace(AssignId))
                {
                    string q = string.Format("SELECT * FROM TBL_FORMS WHERE Assign_To= " + AssignId + " and Category = " + "'" + category + "'");
                    ds = otms.GetDataTable(q);
                    return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
                }
                else
                {
                    return this.RedirectToAction("Index", "Login");
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        public ActionResult getreport(string fid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_GetFormReports_Selector " + fid + "," + UserId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getFormsForSelector(string Category)
        {
            var ds = new DataTable();
            Userlogin userlogin = new Userlogin();
            string AssignId = userlogin.GetUserTypeId().ToString();
            //string UserId = "1";
            try
            {
                if (!string.IsNullOrWhiteSpace(AssignId))
                {
                    string q = string.Format("SELECT * FROM TBL_FORMS WHERE Assign_To= " + AssignId + " and category = '" + Category + "'");
                    ds = otms.GetDataTable(q);
                    return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
                }
                else
                {
                    return this.RedirectToAction("Index", "Login");
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        public ActionResult getreportNew()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Role = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                //if (Role == "5")
                //{
                //    string q = string.Format("EXEC SP_GetFormReports_Selector_new " + UserId);
                //    ds = otms.GetDataTable(q);
                //}
                //else
                if ( Role == "9"|| Role=="11")
                {
                    string q = string.Format("EXEC [SP_GetFormReports_physio] " + UserId);
                    ds = otms.GetDataTable(q);
                }
                else if (Role == "5" || Role == "6" || Role == "7")
                {
                    string q = string.Format("EXEC [SP_GetFormReports_superselector] " + UserId);
                    ds = otms.GetDataTable(q);
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult UploadTextFieldValues(string FormName, string data, string dataVal, int FORMID, string category, string ShowStatus, string KscaUid, string MatchId)
        {
            string Result = "";
            //string Autoid;
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                data = data.Remove(data.Length - 1);
                //var insertquery = "";
                dataVal = dataVal.Remove(dataVal.Length - 1);
                var insertquery2 = "";
                if (string.IsNullOrWhiteSpace(MatchId) || MatchId == "undefined")
                {
                    MatchId = "null";
                }
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                insertquery2 = string.Format("Insert into Form_desc_Values(FormName,createdby,FORMID," + data + ",Category,Showstatus,KSCA_ID,MATCHID,SUBMITTEDTIME) VALUES('{0}',{1},{2},{3},'{4}',{5},'{6}','{7}','{8}')", FormName, UserId, FORMID, dataVal, category, ShowStatus, KscaUid, MatchId == null ? "NULL" : MatchId, formattedDateTime);
                //insertquery = string.Format("UPDATE Form_desc_Name SET "+ data +" where createdby={0} and formname={1}", UserId, "'" + FormName + "'");
                //insertquery2 = string.Format("UPDATE Form_desc_Values SET " + dataVal + " where createdby={0} and formname={1}", UserId, "'" + FormName + "'");
                insertquery2 = insertquery2.Replace("'null'", "null");
                //var res = otms.ExecuteQuery(insertquery);
                bool res2 = otms.ExecuteQuery(insertquery2);
                //Autoid = res2;
                if (res2)
                    Result = "Success";
                else
                    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(new { Result = Result }, JsonRequestBehavior.AllowGet);
        }
        public ActionResult UploadTextFieldValuesNew(string FormName, string dataVal, int FORMID, string Autoid, string Showstatus)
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
                insertquery2 = string.Format("UPDATE Form_desc_Values SET " + dataVal + ",Showstatus={2} where Formid={0} and autoid={1}", FORMID, Autoid, Showstatus);
                //insertquery = insertquery.Replace("'null'", "null");
                //var res = otms.ExecuteQuery(insertquery);
                var res2 = otms.ExecuteQuery(insertquery2);
                if (FORMID.ToString() == "22")
                {
                    string UID = otms.GetSingleValue(string.Format("SELECT KSCA_ID from Form_desc_Values WHERE AUTOID={0}", Autoid));
                    string Campid = otms.GetSingleValue(string.Format("SELECT Campid from Form_desc_Values WHERE AUTOID={0}", Autoid));
                    string RTP = otms.GetSingleValue(string.Format("SELECT FORM_DESC_V151 from Form_desc_Values WHERE AUTOID={0}", Autoid));
                    if (RTP == "YES" && Showstatus == "0")
                    {
                        var r = otms.ExecuteQuery(string.Format("UPDATE Form_desc_Values SET FORM_DESC_V301 = 'YES' WHERE CAMPID={0} and FORMID=21 AND KSCA_ID='{1}'", Campid, UID));
                    }
                }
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
        public ActionResult ChangeShowStatusFlag(int Autoid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result;
            try
            {
                var exist2 = string.Format("SELECT COUNT(*) FROM Form_Desc_Values WHERE Autoid={0} and ShowStatus = 1", Autoid);
                var isexist = otms.GetSingleValue(exist2);
                if (isexist == "0")
                {
                    string q = string.Format("UPDATE Form_Desc_Values SET SHOWSTATUS = 1 WHERE AUTOID = " + Autoid);
                    var res2 = otms.ExecuteQuery(q);
                    if (res2)
                        Result = "Success";
                    else
                        Result = "Error";
                }
                else
                {
                    Result = "Added";
                }


            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetTournamentNames()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM Competition order by compid desc");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetAllFixturesAssigned()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT M.*,A.USERNAME as ASSIGNEDNAME FROM [OTMS].[dbo].[Assign_Fixtures] M join TBL_USER A on A.USERID = M.Aassigned_By WHERE M.Aassigned_To =" + UserId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetAssignedMatches()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT A.*,C.Name AS COMPNAME FROM Assign_Fixtures A JOIN Competition C ON C.CompId=A.Competitionid WHERE A.Aassigned_To={0} and A.CloseStatus=0", UserId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult DeletePlayerMySelection(string id)
        {
            string Result = "Failed";
            try
            {
                string insertquery = string.Format("DELETE Selector_Players WHERE Autoid = {0}", id);
                var res = otms.ExecuteQuery(insertquery);
                if (res)
                {
                    Result = "Success";
                }
                else
                {
                    Result = "Failed";
                }
            }

            catch (Exception ex)
            {
                throw ex;
            }

            return Json(new { Result = Result }, JsonRequestBehavior.AllowGet);
        }
        public ActionResult AddToList(string playername, string playerid, string SelectionName)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result;
            try
            {
                var exist2 = string.Format("SELECT COUNT(*) FROM Selector_Players WHERE Playerid={0} and Userid = {1} and SelectionName = '{2}'", playerid, UserId, SelectionName);
                var isexist = otms.GetSingleValue(exist2);
                if (isexist == "0")
                {
                    string q = string.Format("INSERT INTO Selector_Players (PLAYERID,PLAYERNAME,USERID,SelectionName) VALUES ({0},'{1}',{2},'{3}')", playerid, playername, UserId, SelectionName);
                    var res2 = otms.ExecuteQuery(q);
                    if (res2)
                        Result = "Success";
                    else
                        Result = "Error";
                }
                else
                {
                    Result = "Added";
                }


            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult getFavoritesFromList()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleId = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            string q = "";
            try
            {
                if (!string.IsNullOrWhiteSpace(RoleId))
                {
                    q = string.Format("SELECT S.*,R.UID FROM SELECTOR_PLAYERS S JOIN PLAYERPROFILE R ON R.PLAYERID = S.PLAYERID WHERE USERID = " + UserId);
                }
                //else if (RoleId == "7")
                //{
                //    q = string.Format("SELECT S.*,R.UID FROM SELECTOR_PLAYERS S JOIN PLAYERPROFILE R ON R.PLAYERID = S.PLAYERID");
                //}

                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetAllSelectorsFeedback()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleId = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT A.*,Name AS ROLENAME FROM TBL_USER A JOIN Role_Master ON A.ROLE = Id WHERE INTERNALCLIENT=0 AND ROLE IN(5,6)");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult PostCommentFeedback(string assign, string comment)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "";
            try
            {
                var insertquery2 = "";
                insertquery2 = string.Format("Insert into   (USERID,COMMENT,COMMENTEDID,COMMENTEDDATE) VALUES({0},'{1}',{2},GETDATE())", UserId, comment, assign);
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
        public ActionResult GetPlayerDetailsWIthUID(string uid,string format)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_MASTERADMIN @REPORTID=3,@KSCA='{0}',@format='{1}'", uid,format);
                ds = otms.GetDataSet(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
    }

}