using Newtonsoft.Json;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Runtime.Remoting.Metadata.W3cXsd2001;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers
{
    public class AdminController : Controller
    {
        //public string UserId = "1";
        MasterDAL otms = new MasterDAL("OTMS");
        MasterDAL otmsCloud = new MasterDAL("OTMSCloud");
        MasterDAL fsa = new MasterDAL("FSA");
        //MasterDAL ksca = new MasterDAL("KSCA");
        // GET: Admin
        public ActionResult AllCategory()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult FormBuilder()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CreateUser()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CreateEvent()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult Fixtures()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)) || (RoleID == "2") || (RoleID == "7") ? (ActionResult)this.View() : this.RedirectToAction("Index", "Login");
        }
        public ActionResult ViewAssignedMatches()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult RegisterPlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CreateCamp()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult TestBuilder()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)) || (RoleID == "2" || RoleID == "10") ? (ActionResult)this.View() : this.RedirectToAction("Index", "Login");
        }
        public ActionResult InsertFixtures()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult SessionCreation()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CompetitionTeam()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CompetitionSquad()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CreateVenues()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CreateCompetition()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult CreateTeams()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult MedicStaffIndex()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult FSAPlayerList()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult CoachReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            //var ds = new DataSet();
            //if (!string.IsNullOrWhiteSpace(UserId))
            //{
            //    ds = otms.GetDataSet(string.Format("EXEC SP_MASTERADMIN @REPORTID=8"));
            //}
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult ViewDailyReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult ZoneMaster()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult TFReport(int? compid, string category = null, string Age = null)
        {
            var tbl = new DataTable();
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (!string.IsNullOrWhiteSpace(category))
            {
                string selectquery = string.Format("EXEC [SP_MasterAdmin] @REPORTID=7,@COMPID='{0}',@Role='{1}',@AgeCategory='{2}'", compid, category, Age).Replace("'All'", "NULL").Replace("''", "NULL");
                tbl = otmsCloud.GetDataTable(selectquery);
            }

            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View(tbl);
        }
        public ActionResult ReportSelector()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult InjuryReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)) || (RoleID == "2") || (RoleID == "11") ? (ActionResult)this.View() : this.RedirectToAction("Index", "Login");
        }
        public ActionResult ExportContents()
        {
            return View();
        }
        public ActionResult CalendarView()
        {
            return View();
        }
        public ActionResult CampView()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult InactiveUsers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult CoachManagement()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "2") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult ViewFormsSelector(string mid, string uid, string status)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            if (!String.IsNullOrWhiteSpace(mid) && !String.IsNullOrWhiteSpace(uid))
            {
                string matchName = otms.GetSingleValue("SELECT MATCHNAME FROM ASSIGN_FIXTURES WHERE MATCHID=" + mid);
                ViewBag.MatchName = matchName;
                string q = string.Empty;
                if (status.ToUpper() == "SUBMITTED")
                {
                    q = string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName FROM Form_desc_Values WHERE createdby={0} and matchid={1} and showstatus=1 order by autoid desc", uid, mid);
                }
                else
                {
                    q = string.Format("SELECT AutoId,FormID,FormName,Form_Desc_V1 as PlayerName,KSCA_ID,Form_Desc_V3 as MatchName FROM Form_desc_Values WHERE createdby={0} and matchid={1} and showstatus=0 order by autoid desc", uid, mid);
                }
                dt = otms.GetDataTable(q);

            }

            return (!string.IsNullOrWhiteSpace(RoleID)) || (!string.IsNullOrWhiteSpace(UserId)) || (RoleID == "2") || (RoleID == "7") ? (ActionResult)this.View(dt) : this.RedirectToAction("Index", "Login");
        }
        public ActionResult getFormsForAdmin()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM TBL_FORMS");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetAllTrdo()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT A.*,R.Name as RoleName FROM TBL_USER A Join Role_Master R on A.ROLE = R.Id");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        [HttpPost, ValidateInput(false)]
        public ActionResult SaveForm(FormBuilder Data)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "";
            try
            {
                Data.key = Data.key.Remove(Data.key.Length - 1);
                Data.value = Data.value.Remove(Data.value.Length - 1);
                Data.updateQuery = Data.updateQuery.Remove(Data.updateQuery.Length - 1);
                //string UserId = "1";
                var exist = string.Format("SELECT COUNT(*) FROM TBL_FORMS WHERE NAME={0} and Assign_to = {1} and category = {2}", "'" + Data.FormName + "'", Data.Assignto, "'" + Data.Category + "'");
                var exist2 = string.Format("SELECT COUNT(*) FROM Form_desc_Name WHERE FormNAME={0}", "'" + Data.FormName + "'");
                var isexist = otms.GetSingleValue(exist);
                var isexist2 = otms.GetSingleValue(exist2);
                var insertquery = "";
                var insertquery2 = "";
                bool res = false;
                if (Convert.ToInt32(isexist) == 0 && Convert.ToInt32(isexist2) == 0)
                {
                    insertquery = string.Format("Insert into TBL_FORMS(userid,Formdata,Status,name,Assign_to,category) OUTPUT INSERTED.AUTOID VALUES({0},'{1}',{2},'{3}',{4},'{5}')", UserId, Data.Formdata, 1, Data.FormName, Data.Assignto, Data.Category);
                    var res3 = otms.GetSingleValue(insertquery);
                    res = true;
                    insertquery2 = string.Format("Insert into Form_desc_Name(FormName,createdby,FORMID," + Data.key + ",Category,KSCA_ID) VALUES('{0}',{1},{2},{3},'Category','KSCA_ID')", Data.FormName, UserId, res3, Data.value);
                }
                else if (Convert.ToInt32(isexist) == 0 && Convert.ToInt32(isexist2) == 1)
                {
                    insertquery = string.Format("Insert into TBL_FORMS(userid,Formdata,Status,name,Assign_to,category) OUTPUT INSERTED.AUTOID VALUES({0},'{1}',{2},'{3}',{4},'{5}')", UserId, Data.Formdata, 1, Data.FormName, Data.Assignto, Data.Category);
                    var res3 = otms.GetSingleValue(insertquery);
                    res = true;
                    insertquery2 = string.Format("UPDATE Form_desc_Name SET " + Data.updateQuery + ",Formid=" + res3 + " WHERE createdby={0} AND FormName='{1}'", UserId, Data.FormName);
                }
                else if (Convert.ToInt32(isexist) == 1 && Convert.ToInt32(isexist2) == 0)
                {
                    insertquery = string.Format("UPDATE TBL_FORMS SET Status=1,Formdata='{0}' OUTPUT INSERTED.AUTOID WHERE userid={1} AND Name='{2}' and Assign_to={3} and category = '{4}'", Data.Formdata, UserId, Data.FormName, Data.Assignto, Data.Category);
                    var res3 = otms.GetSingleValue(insertquery);
                    res = true;
                    insertquery2 = string.Format("Insert into Form_desc_Name(FormName,createdby,FORMID," + Data.key + ",Category,KSCA_ID) VALUES('{0}',{1},{2},{3},'Category','KSCA_ID')", Data.FormName, UserId, res3, Data.value);
                }
                else
                {
                    insertquery = string.Format("UPDATE TBL_FORMS SET Status=1,Formdata='{0}' WHERE userid={1} AND Name='{2}' and Assign_to={3} and category = '{4}'", Data.Formdata, UserId, Data.FormName, Data.Assignto, Data.Category);
                    res = otms.ExecuteQuery(insertquery);
                    insertquery2 = string.Format("UPDATE Form_desc_Name SET " + Data.updateQuery + " WHERE createdby={0} AND FormName='{1}'", UserId, Data.FormName);
                }
                var res2 = otms.ExecuteQuery(insertquery2);
                if (res2 && res)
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
        public ActionResult CopyFormFunction(string formName)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            string Result = "Failed";
            try
            {
                string query = string.Format("SELECT * FROM TBL_FORMS WHERE NAME ='{0}' AND USERID = {1}", formName, UserId);
                dt = otms.GetDataTable(query);
                if (dt.Rows.Count > 0)
                {
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return Json(new { dt = dt.ToJson(), Result = Result }, JsonRequestBehavior.AllowGet);
        }
        public ActionResult DeleteFormValues(int formId)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            string Result = "Failed";
            string Form = "NA";
            try
            {
                string query = string.Format("SELECT * FROM TBL_FORMS WHERE AUTOID ={0} AND USERID = {1}", formId, UserId);

                dt = otms.GetDataTable(query);
                if (dt.Rows.Count > 0)
                {
                    Form = "A";
                    string Delquery = string.Format("EXEC SP_DELETEFORMS " + formId + "," + UserId);
                    var res = otms.ExecuteQuery(Delquery);
                    if (res)
                    {
                        Result = "Success";
                    }
                    else
                    {
                        Result = "Failed";
                    }
                }
                else
                {
                    Form = "NA";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return Json(new { Form = Form, Result = Result }, JsonRequestBehavior.AllowGet);
        }
        //public ActionResult SaveForm(FormBuilder Data)
        //{
        //    string Result = "";
        //    try
        //    {
        //        //string UserId = "1";

        //        var insertquery = "";
        //        insertquery = string.Format("EXEC FORM_UPDATE_INSERT_UPDATE @USERID={0},@DATA={1},@STATUS={2},@NAME={3}",UserId,"'"+Data.Formdata+"'",'1',"'"+Data.FormName+"'");
        //        var res = otms.ExecuteQuery(insertquery);
        //        if (res)
        //            Result = "Success";
        //        else
        //            Result = "Error";
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }
        //    return Json(Result, JsonRequestBehavior.AllowGet);
        //}
        public ActionResult CreateNewUser(string Username, string Password, string Role, string Email, string FullName, string AgeGroup, string UserAccess, string UID, string Gender, string ShowInjury)
        {
            var dt = new DataTable();
            string Result = "Failed";
            string Form = "";
            try
            {
                string query = string.Format("SELECT * FROM TBL_USER WHERE USERNAME ='{0}'", Username);

                dt = otms.GetDataTable(query);
                if (dt.Rows.Count == 0)
                {
                    int UserTypeId = 0;
                    if (Role == "3")
                    {
                        UserTypeId = 1;
                    }
                    else if (Role == "5" || Role == "6" || Role == "7" || Role == "8")
                    {
                        UserTypeId = 2;
                    }
                    else if (Role == "9")
                    {
                        UserTypeId = 3;
                    }
                    else if (Role == "10")
                    {
                        UserTypeId = 4;
                    }
                    else if (Role == "11")
                    {
                        UserTypeId = 5;
                    }
                    string insertquery = string.Format("INSERT INTO TBL_USER (USERNAME,PASSWORD,ROLE,EMAIL,Active,USERTYPEID,FULLNAME,AGECATEGORY,INTERNALCLIENT,UserAccess,UID,Gender,ShowInjury) VALUES('{0}','{1}',{2},'{3}',1,{4},'{5}','{6}',0,{7},'{8}',{9},'{10}')", Username.Replace("'", "|"), Password.Replace("'", "|"), Role, Email.Replace("'", "|"), UserTypeId, FullName.Replace("'", "|"), AgeGroup, UserAccess, UID, Gender, ShowInjury);
                    insertquery = insertquery.Replace("''", "NULL").Replace("'undefined'", "NULL");
                    insertquery = insertquery.Replace("|", "''");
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
                else
                {
                    Form = "Exist";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return Json(new { Form = Form, Result = Result }, JsonRequestBehavior.AllowGet);
        }
        public ActionResult getAllUser()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            string q;
            try
            {
                string check = string.Format("SELECT INTERNALCLIENT FROM TBL_USER WHERE USERID = " + UserId);
                var client = otms.GetSingleValue(check);
                if (client == "True")
                {
                    q = string.Format("SELECT u.*,(SELECT CategoryName FROM [dbo].[Get_AgeCategoryMaster](u.Agecategory) ) AS AGECATEGORY_FULL,R.Name as ROLENAME FROM TBL_USER u JOIN Role_Master R ON R.Id = u.ROLE order by u.userid ");
                }
                else
                {
                    q = string.Format("SELECT u.*,(SELECT CategoryName FROM [dbo].[Get_AgeCategoryMaster](u.Agecategory) ) AS AGECATEGORY_FULL,R.Name as ROLENAME FROM TBL_USER u JOIN Role_Master R ON R.Id = u.ROLE WHERE U.INTERNALCLIENT=0 order by u.userid ");
                }
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult UpdateUserDetails(string Username, string Password, string Role, string Email, string Active, string userid, string AgeGroup, string FullName, string UserAccess, string Client, string UID, string Gender, string ShowInjury)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            string Result = "Failed";
            try
            {

                int UserTypeId = 0;
                if (Role == "3")
                {
                    UserTypeId = 1;
                }
                else if (Role == "5" || Role == "6" || Role == "7" || Role == "8")
                {
                    UserTypeId = 2;
                }
                else if (Role == "9")
                {
                    UserTypeId = 3;
                }
                else if (Role == "10")
                {
                    UserTypeId = 4;
                }
                else if (Role == "11")
                {
                    UserTypeId = 5;
                }
                string insertquery;
                if (UserId == "1")
                {
                    insertquery = string.Format("UPDATE TBL_USER SET USERNAME = '{0}',PASSWORD='{1}',EMAIL='{2}',ROLE={3},USERTYPEID={4},ACTIVE='{5}',FULLNAME = '{7}',AGECATEGORY='{8}',UserAccess={9},InternalClient={10},UID='{11}',Gender={12},SHOWINJURY='{13}' WHERE USERID ={6}", Username.Replace("'", "|"), Password.Replace("'", "|"), Email.Replace("'", "|"), Role, UserTypeId, Active, userid, FullName.Replace("'", "|"), AgeGroup, UserAccess, Client, UID, Gender, ShowInjury);
                    insertquery = insertquery.Replace("''", "NULL").Replace("'undefined'", "NULL").Replace("'null'", "NULL");
                    insertquery = insertquery.Replace("|", "''");
                }
                else
                {
                    insertquery = string.Format("UPDATE TBL_USER SET USERNAME = '{0}',PASSWORD='{1}',EMAIL='{2}',ROLE={3},USERTYPEID={4},ACTIVE='{5}',FULLNAME = '{7}',AGECATEGORY='{8}',UserAccess={9},InternalClient=0,UID='{10}',Gender={11},SHOWINJURY='{12}' WHERE USERID ={6}", Username.Replace("'", "|"), Password.Replace("'", "|"), Email.Replace("'", "|"), Role, UserTypeId, Active, userid, FullName.Replace("'", "|"), AgeGroup, UserAccess, UID, Gender, ShowInjury);
                    insertquery = insertquery.Replace("''", "NULL").Replace("'undefined'", "NULL").Replace("'null'", "NULL");
                    insertquery = insertquery.Replace("|", "''");
                }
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
        public ActionResult DeleteUserDetails(string id)
        {
            var dt = new DataTable();
            string Result = "Failed";
            try
            {


                // string insertquery = string.Format("DELETE TBL_USER WHERE USERID = {0}", id);
                string insertquery = string.Format("UPDATE TBL_USER SET ACTIVE=0 WHERE USERID = {0}", id);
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
        //public ActionResult AddToAssignedFixture(string compid, string matchid, string matchname, string assignedto,string teama,string teamb,string date,string time,string ground,string role)
        //{
        //    Userlogin userlogin = new Userlogin();
        //    string UserId = userlogin.GetUserID().ToString();
        //    string Result; string query;

        //    try
        //    {
        //        var exist2 = string.Format("SELECT COUNT(*) FROM Assign_Fixtures WHERE matchid={0} and Competitionid = {1}", matchid,compid);
        //        var isexist = otms.GetSingleValue(exist2);
        //        if (isexist == "0")
        //        {
        //            query = string.Format("INSERT INTO Assign_Fixtures (MATCHID,MATCHNAME,Competitionid,Aassigned_To,Aassigned_By,Matchdate,matchtime,TeamA,TeamB,Ground,role,InsertedTime) VALUES ({0},'{1}',{2},{3},{4},'{5}','{6}','{7}','{8}','{9}',{10},getdate())", matchid, matchname,compid,assignedto, UserId,date,time,teama,teamb,ground,role);

        //        }
        //        else
        //        {
        //            query = string.Format("UPDATE Assign_Fixtures SET  Aassigned_To ={0},Aassigned_By={1},Role={4} WHERE MATCHID = {2} AND Competitionid={3}", assignedto,UserId,matchid,compid,role);
        //        }
        //        var res2 = otms.ExecuteQuery(query);
        //        if (res2)
        //            Result = "Success";
        //        else
        //            Result = "Error";
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }
        //    return Json(Result, JsonRequestBehavior.AllowGet);
        //}
        public ActionResult GetAllFixturesAssigned()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM Assign_Fixtures ");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public static async Task<DataTable> GetInfo(string requestParams)
        {
            // Initialization.  
            DataTable responseObj = new DataTable();

            // HTTP GET.  
            using (var client = new HttpClient())
            {
                // Setting Base address.  
                client.BaseAddress = new Uri("https://cloud.cricket-21.com/");

                // Setting content type.  
                client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

                // Initialization.  
                HttpResponseMessage response = new HttpResponseMessage();

                // HTTP GET  
                response = await client.GetAsync("cricketapi/api/otms/GetFixture?compid=" + requestParams).ConfigureAwait(false);

                // Verification  
                if (response.IsSuccessStatusCode)
                {
                    // Reading Response.  
                    string result = response.Content.ReadAsStringAsync().Result;
                    responseObj = (DataTable)JsonConvert.DeserializeObject(result, (typeof(DataTable)));
                    //responseObj = JsonConvert.DeserializeObject<DataTable>(result);
                }
            }
            return responseObj;
        }
        [HttpGet]
        public ActionResult GetFixture(string compid)
        {
            var dt = new DataTable();
            var dt2 = new DataTable();
            try
            {
                dt2 = otms.GetDataTable("EXEC SP_MasterAdmin @REPORTID=2");
                using (WebClient client = new WebClient())
                {
                    string urlQry = "https://cloud.cricket-21.com/cricketapi/api/otms/GetFixture?compid=" + compid;
                    var Data = client.DownloadString(urlQry);
                    var result = JsonConvert.DeserializeObject<DataTable>(Data);
                    if (result != null)
                    {
                        dt = result;
                        dt.Columns.Add("CloseStatus", typeof(string));
                    }

                }

                foreach (DataRow row in dt2.Rows)
                {
                    string matchid1 = row["Matchid"].ToString();
                    string compid1 = row["Competitionid"].ToString();
                    foreach (DataRow row2 in dt.Rows)
                    {
                        string matchid2 = row2["matchid"].ToString();
                        string compid2 = row2["CompetitionID"].ToString();
                        if (matchid1 == matchid2 && compid1 == compid2)
                        {
                            var closeStatus = row["Closestatus"].ToString();
                            row2["AssignTo"] = row["Aassigned_To"];
                            row2["CloseStatus"] = closeStatus;
                            //row2["AssignToRole"] = row["Role"];
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        //public ActionResult GetFixture(string compid)
        //{
        //    var dt = new DataTable();
        //    var dt2 = new DataTable();
        //    try
        //    {
        //        dt = ksca.GetDataTable("exec SP_Get_Fixtures  @Compid=" + compid);
        //        dt2 = otms.GetDataTable("select distinct p.Matchid as Matchid,p.Competitionid ,(STUFF((SELECT ',' + UseridTemp from(select *,convert(varchar(100),Aassigned_To) as UseridTemp from  Assign_Fixtures ) C  where C.Matchid=P.Matchid order by C.Matchid desc FOR XML PATH ('')), 1, 1, '')) as Aassigned_To from Assign_Fixtures P order by P.Matchid");
        //        dt.Columns.Add("AssignTo", typeof(string));

        //        foreach (DataRow row in dt2.Rows)
        //        {
        //            string matchid1 = row["Matchid"].ToString();
        //            string compid1 = row["Competitionid"].ToString();
        //            foreach (DataRow row2 in dt.Rows)
        //            {
        //                string matchid2 = row2["matchid"].ToString();
        //                string compid2 = row2["CompetitionID"].ToString();
        //                if (matchid1 == matchid2 && compid1 == compid2)
        //                {
        //                    row2["AssignTo"] = row["Aassigned_To"];
        //                    //row2["AssignToRole"] = row["Role"];
        //                }
        //            }
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }

        //    return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        //}

        public ActionResult GetAssignedMatchUser()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_MASTERADMIN @REPORTID=4");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult UpdateAssignedUserDetails(string id, string assign, string role)
        {
            string Result = "Failed";
            try
            {
                string q = string.Format("UPDATE Assign_Fixtures SET Aassigned_To = {0} ,Role = {1} WHERE AUTOID={2}", assign, role, id);
                var ds = otms.ExecuteQuery(q);
                if (ds)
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
        public ActionResult DeleteUserAssignedFixture(string id)
        {
            var dt = new DataTable();
            string Result = "Failed";
            try
            {


                string insertquery = string.Format("DELETE Assign_Fixtures WHERE Autoid = {0}", id);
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
        public JsonResult DeleteFormValue(string id)
        {
            string Result = "Failed";
            try
            {


                string insertquery = string.Format("DELETE Form_desc_values WHERE Autoid = {0}", id);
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
        public ActionResult AddToAssignedFixture(string compid, string matchid, string matchname, string assignedto, string teama, string teamb, string date, string time, string ground)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "";
            try
            {
                //string[] Users = assignedto.Split(',');
                //foreach(string Id in Users)
                //{
                //    var Role = otms.GetSingleValue("SELECT ROLE FROM TBL_USER WHERE USERID = " + Id);
                //    query = string.Format("INSERT INTO Assign_Fixtures (MATCHID,MATCHNAME,Competitionid,Aassigned_To,Aassigned_By,Matchdate,matchtime,TeamA,TeamB,Ground,role,InsertedTime) VALUES ({0},'{1}',{2},{3},{4},'{5}','{6}','{7}','{8}','{9}',{10},getdate())", matchid, matchname, compid, Id, UserId, date, time, teama, teamb, ground,Role);
                //    bool res2 = otms.ExecuteQuery(query);
                //    Result += res2.ToString()+ ",";
                //}
                DateTime InsertedDate = DateTime.Now;
                string formattedDateTime = InsertedDate.ToString("yyyy-MM-dd HH:mm:ss");
                string insertquery = string.Format("EXEC [SP_Insert_Assign_Fixtures] @Compid ={0},@Matchid ={1}, @MatchName ='{2}',@Aassigned_By ={3}, @MatchDate ='{4}', @MatchTime ='{5}', @TeamA ='{6}', @TeamB ='{7}', @Ground ='{8}', @InsertedTime ='{10}', @Aassigned_To ='{9}'", compid, matchid, matchname, UserId, date, time, teama, teamb, ground, assignedto, formattedDateTime);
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
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult LockMatchFixture(string Compid, string Matchid, string status)
        {
            string Result = "Error";
            try
            {
                var q = otms.ExecuteQuery(string.Format("EXEC SP_MasterAdmin @REPORTID=1,@COMPID={0},@MATCHID={1},@STATUS={2}", Compid, Matchid, status));
                if (q)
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
        public ActionResult LockMatchFixtureForSelector(string autoid, string Matchid, string status, string assignedto)
        {
            string Result = "Error";
            try
            {
                var q = otms.ExecuteQuery(string.Format("UPDATE ASSIGN_FIXTURES SET CLOSESTATUS ={2} WHERE MATCHID={1} AND Autoid ={0} and Aassigned_to={3}", autoid, Matchid, status, assignedto));
                if (q)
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
        public ActionResult GetRoleMaster()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM ROLE_MASTER");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult CreateTest(string Formname, string Assignto, string Params, string isOrder, string Derivative = null, string Formula = null, string Summary = null, bool IsGroup = false, string GroupName = null, string Benchmark = null, string Report = null, string Columndb = null)
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            string TypeId = userlogin.GetUserTypeId().ToString();
            string Result = "Error";
            try
            {
                string query; string Insert_FormDesc;
                bool res1 = false; bool res2 = false;
                string count_testMaster = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TBL_TESTENTRY WHERE FORMNAME='{0}' AND USERID={1} AND ASSIGN_TO={2}", Formname, userId, Assignto));
                string count_testName = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TEST_DESC_NAME WHERE FORMNAME='{0}' AND USERID={1} AND ASSIGNED_TO={2}", Formname, userId, Assignto));
                string paramSplit = Params;
                if (!string.IsNullOrWhiteSpace(Derivative) && Derivative != "null")
                {
                    paramSplit = Params + "," + Derivative;
                    Formula = Formula.ToUpper();
                }
                string GroupNameTrim = GroupName;
                if (!string.IsNullOrWhiteSpace(GroupNameTrim))
                {
                    GroupNameTrim = GroupName.TrimEnd(',');
                    GroupNameTrim = GroupNameTrim.Replace("null", "");
                }
                string[] Param = paramSplit.Split(',');
                string dataQuery_column = "Test_Desc_1,";
                string dataQuery_value = "'" + Param[0] + "'" + ",";
                string dataQuery_Update = "Test_Desc_1=" + "'" + Param[0] + "'" + ",";
                int count = 2;
                if (IsGroup)
                {
                    string[] GroupArr = GroupNameTrim.Split(',');
                    for (int i = 1; i < Param.Length && count <= 25; i++)
                    {
                        if (i < GroupArr.Length)
                        {
                            if (string.IsNullOrWhiteSpace(GroupArr[i]))
                            {
                                dataQuery_column += "Test_Desc_" + count + ",";
                                dataQuery_value += "'" + Param[i] + "'" + ",";
                                dataQuery_Update += "Test_Desc_" + count + "=" + "'" + Param[i].Replace("'", "''") + "'" + ",";
                            }
                            else
                            {
                                if (!string.IsNullOrWhiteSpace(GroupArr[i]) && GroupArr[i].Contains('|'))
                                {
                                    string[] splitGN = GroupArr[i].Split('|');
                                    for (int j = 0; j < splitGN.Length; j++)
                                    {

                                        dataQuery_column += "Test_Desc_" + count + ",";
                                        dataQuery_value += "'" + Param[i] + "(" + splitGN[j] + ")" + "'" + ",";
                                        dataQuery_Update += "Test_Desc_" + count + "=" + "'" + Param[i].Replace("'", "''") + "(" + splitGN[j] + ")" + "'" + ",";
                                        if (j != splitGN.Length - 1)
                                        {
                                            count++;
                                        }

                                    }
                                }
                                else
                                {
                                    dataQuery_column += "Test_Desc_" + count + ",";
                                    dataQuery_value += "'" + Param[i] + "(" + GroupArr[i] + ")" + "'" + ",";
                                    dataQuery_Update += "Test_Desc_" + count + "=" + "'" + Param[i].Replace("'", "''") + "(" + GroupArr[i] + ")" + "'" + ",";
                                }

                            }
                        }
                        else
                        {
                            dataQuery_column += "Test_Desc_" + count + ",";
                            dataQuery_value += "'" + Param[i] + "'" + ",";
                            dataQuery_Update += "Test_Desc_" + count + "=" + "'" + Param[i].Replace("'", "''") + "'" + ",";
                        }
                        count++;

                    }
                }
                else
                {
                    for (int i = 1; i < Param.Length && count <= 25; i++)
                    {
                        dataQuery_column += "Test_Desc_" + count + ",";
                        dataQuery_value += "'" + Param[i] + "'" + ",";
                        dataQuery_Update += "Test_Desc_" + count + "=" + "'" + Param[i].Replace("'", "''") + "'" + ",";

                        count++;
                    }
                }

                dataQuery_column = dataQuery_column.TrimEnd(',');
                dataQuery_value = dataQuery_value.TrimEnd(',');
                dataQuery_Update = dataQuery_Update.TrimEnd(',');

                string BenchMarkTrim = Benchmark;
                string ColumnDB = Columndb;
                if (!string.IsNullOrWhiteSpace(BenchMarkTrim))
                {
                    BenchMarkTrim = BenchMarkTrim.TrimEnd(',');
                    BenchMarkTrim = BenchMarkTrim.Replace("null", "");
                }
                if (!string.IsNullOrWhiteSpace(Columndb))
                {
                    ColumnDB = ColumnDB.TrimEnd(',');
                    ColumnDB = ColumnDB.Replace("null", "");
                }
                if (Convert.ToInt32(count_testMaster) == 0 && Convert.ToInt32(count_testName) == 0)
                {
                    query = string.Format("INSERT INTO TBL_TESTENTRY (FORMNAME,USERID,ASSIGN_TO,PARAMETERS,DERIVATIVECOLUMNS,FORMULA,SUMMARYFIELD,ISGROUP,GROUPNAME,BENCHMARKTITLE,REPORTCOLUMN,DbColumns,ISORDER) OUTPUT INSERTED.FormId VALUES ('{0}',{1},{2},'{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}','{12}')", Formname, userId, Assignto, Params, Derivative, Formula, Summary, IsGroup, GroupNameTrim, BenchMarkTrim, Report.Replace("'", "''"), ColumnDB, isOrder);
                    query = query.Replace("''", "NULL");
                    query = query.Replace("'null'", "NULL");
                    query = query.Replace("'undefined'", "NULL");
                    string Insert_GetId = otms.GetSingleValue(query);
                    res1 = true;
                    Insert_FormDesc = string.Format("INSERT INTO TEST_DESC_NAME (USERID,ASSIGNED_TO,FORMID,FORMNAME,SHOWSTATUS,KSCA_ID,CAMPID,SESSIONID,FORMDATE," + dataQuery_column + ") VALUES ({0},{1},{2},'{3}',1,'KSCAID','CAMP','SESSION','DATE',{4})", userId, Assignto, Insert_GetId, Formname, dataQuery_value);
                    Insert_FormDesc = Insert_FormDesc.Replace("''", "NULL");
                    Insert_FormDesc = Insert_FormDesc.Replace("'null'", "NULL");
                    Insert_FormDesc = Insert_FormDesc.Replace("'NULL'", "NULL");
                }
                else if (Convert.ToInt32(count_testMaster) == 0 && Convert.ToInt32(count_testName) == 1)
                {
                    query = string.Format("INSERT INTO TBL_TESTENTRY (FORMNAME,USERID,ASSIGN_TO,PARAMETERS,DERIVATIVECOLUMNS,FORMULA,SUMMARYFIELD,ISGROUP,GROUPNAME,BENCHMARKTITLE,REPORTCOLUMN,DbColumns,isOrder) OUTPUT INSERTED.FormId VALUES ('{0}',{1},{2},'{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}','{12}')", Formname, userId, Assignto, Params, Derivative, Formula, Summary, IsGroup, GroupNameTrim, BenchMarkTrim, Report.Replace("'", "''"), ColumnDB, isOrder);
                    query = query.Replace("''", "NULL");
                    query = query.Replace("'null'", "NULL");
                    query = query.Replace("'NULL'", "NULL");
                    query = query.Replace("'undefined'", "NULL");
                    string Insert_GetId = otms.GetSingleValue(query);
                    res1 = true;
                    var NullUpdate = otms.ExecuteQuery(string.Format("UPDATE TEST_DESC_NAME SET TEST_DESC_1=NULL, TEST_DESC_2=NULL, TEST_DESC_3=NULL, TEST_DESC_4=NULL, TEST_DESC_5=NULL, TEST_DESC_6=NULL, TEST_DESC_7=NULL, TEST_DESC_8=NULL, TEST_DESC_9=NULL, TEST_DESC_10=NULL, TEST_DESC_11=NULL, TEST_DESC_12=NULL, TEST_DESC_13=NULL, TEST_DESC_14=NULL, TEST_DESC_15=NULL, TEST_DESC_16=NULL, TEST_DESC_17=NULL, TEST_DESC_18=NULL, TEST_DESC_19=NULL, TEST_DESC_20=NULL, TEST_DESC_21=NULL, TEST_DESC_22=NULL, TEST_DESC_23=NULL, TEST_DESC_24=NULL, TEST_DESC_25=NULL,Formid=" + Insert_GetId + " WHERE USERID={0} AND FORMNAME='{1}' AND ASSIGNED_TO={2}", userId, Formname, Assignto));
                    Insert_FormDesc = string.Format("UPDATE TEST_DESC_NAME SET " + dataQuery_Update + ",Formid=" + Insert_GetId + " WHERE USERID={0} AND FORMNAME='{1}' AND ASSIGNED_TO={2}", userId, Formname, Assignto);
                    Insert_FormDesc = Insert_FormDesc.Replace("''", "NULL");
                    Insert_FormDesc = Insert_FormDesc.Replace("'null'", "NULL");
                    Insert_FormDesc = Insert_FormDesc.Replace("'NULL'", "NULL");
                }
                else if (Convert.ToInt32(count_testMaster) == 1 && Convert.ToInt32(count_testName) == 0)
                {
                    query = string.Format("UPDATE TBL_TESTENTRY SET Parameters='{0}', DerivativeColumns='{4}',Formula='{5}',SUMMARYFIELD='{6}',ISGROUP='{7}',GROUPNAME='{8}',BENCHMARKTITLE='{9}',ReportColumn='{10}',DbColumns='{11}',isOrder='{12}' OUTPUT INSERTED.FormId WHERE FORMNAME='{1}' AND USERID={2} AND ASSIGN_TO={3}", Params, Formname, userId, Assignto, Derivative, Formula, Summary, IsGroup, GroupNameTrim, BenchMarkTrim, Report.Replace("'", "''"), ColumnDB, isOrder);
                    query = query.Replace("''", "NULL").Replace("'null'", "NULL").Replace("'NULL'", "NULL").Replace("'undefined'", "NULL");
                    string Insert_GetId = otms.GetSingleValue(query);
                    res1 = true;
                    Insert_FormDesc = string.Format("INSERT INTO TEST_DESC_NAME (USERID,ASSIGNED_TO,FORMID,FORMNAME,SHOWSTATUS,KSCA_ID,CAMPID,SESSIONID,FormDate," + dataQuery_column + ") VALUES ({0},{1},{2},'{3}',1,'KSCAID','CAMP','SESSION','DATE',{4})", userId, Assignto, Insert_GetId, Formname, dataQuery_value);
                    Insert_FormDesc = Insert_FormDesc.Replace("''", "NULL");
                    Insert_FormDesc = Insert_FormDesc.Replace("'null'", "NULL");
                    Insert_FormDesc = Insert_FormDesc.Replace("'NULL'", "NULL");
                }
                else
                {
                    query = string.Format("UPDATE TBL_TESTENTRY SET Parameters='{0}',DerivativeColumns='{4}',Formula='{5}',SUMMARYFIELD='{6}',ISGROUP='{7}',GROUPNAME='{8}',BENCHMARKTITLE='{9}',ReportColumn='{10}',DbColumns='{11}',ISORDER='{12}' WHERE FORMNAME='{1}' AND USERID={2} AND ASSIGN_TO={3}", Params, Formname, userId, Assignto, Derivative, Formula, Summary, IsGroup, GroupNameTrim, BenchMarkTrim, Report.Replace("'", "''"), ColumnDB, isOrder);
                    query = query.Replace("''", "NULL").Replace("'null'", "NULL").Replace("'NULL'", "NULL").Replace("'undefined'", "NULL");
                    res1 = otms.ExecuteQuery(query);
                    var NullUpdate = otms.ExecuteQuery(string.Format("UPDATE TEST_DESC_NAME SET TEST_DESC_1=NULL, TEST_DESC_2=NULL, TEST_DESC_3=NULL, TEST_DESC_4=NULL, TEST_DESC_5=NULL, TEST_DESC_6=NULL, TEST_DESC_7=NULL, TEST_DESC_8=NULL, TEST_DESC_9=NULL, TEST_DESC_10=NULL, TEST_DESC_11=NULL, TEST_DESC_12=NULL, TEST_DESC_13=NULL, TEST_DESC_14=NULL, TEST_DESC_15=NULL, TEST_DESC_16=NULL, TEST_DESC_17=NULL, TEST_DESC_18=NULL, TEST_DESC_19=NULL, TEST_DESC_20=NULL, TEST_DESC_21=NULL, TEST_DESC_22=NULL, TEST_DESC_23=NULL, TEST_DESC_24=NULL, TEST_DESC_25=NULL WHERE USERID={0} AND FORMNAME='{1}' AND ASSIGNED_TO={2}", userId, Formname, Assignto));
                    Insert_FormDesc = string.Format("UPDATE TEST_DESC_NAME SET " + dataQuery_Update + " WHERE USERID={0} AND FORMNAME='{1}' AND ASSIGNED_TO={2}", userId, Formname, Assignto).Replace("''", "NULL").Replace("'null'", "NULL").Replace("'NULL'", "NULL");
                }
                res2 = otms.ExecuteQuery(Insert_FormDesc);
                if (res1 && res2)
                {
                    Result = "Success";
                }
                else
                {
                    Result = "Error";
                }
            }
            catch (Exception ex)
            {
                Result = "Error";
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        //************************************************* CREATE EVENT START *************************************************//

        public ActionResult getAllEvent()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT convert(varchar,Start_Date,23) as StartDate, convert(varchar,End_Date,23) as EndDate, * FROM CALENDAREVENTS");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertEvent(string name, string type, string s_date, string e_date)
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            string Result = "Failed";
            string endDate = e_date.ToString();
            // Parse exactly from your input string to the native date format.
            DateTime start_date = DateTime.ParseExact(s_date, "yyyy-mm-dd", null);
            DateTime end_date = DateTime.ParseExact(e_date, "yyyy-mm-dd", null);
            try
            {
                string insertquery = string.Format("Insert INTO CalendarEvents(Event_Name, Event_Type, Start_Date, End_Date, User_ID) VALUES('{0}', {1}, '{2}', '{3}', {4})", name, type, s_date, e_date, userId);
                var ds = otms.ExecuteQuery(insertquery);
                if (ds)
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

        public ActionResult UpdateEventDetails(string auto_id, string event_name, string event_type, string event_startdate, string event_enddate)
        {
            string Result = "Failed";
            string start_date = event_startdate.ToString();
            string end_date = event_enddate.ToString();
            // Parse exactly from your input string to the native date format.
            DateTime event_start_date = DateTime.ParseExact(start_date, "yyyy-MM-dd", null);
            DateTime event_end_date = DateTime.ParseExact(end_date, "yyyy-MM-dd", null);
            int autoid = Convert.ToInt32(auto_id);
            int eventtype = Convert.ToInt32(event_type);
            //int assignedto = Convert.ToInt32(assigned_to);
            try
            {
                string updatequery = string.Format("UPDATE CALENDAREVENTS SET Event_Name = '{0}', Event_Type = {1}, Start_Date = '{2}', End_Date = '{3}' WHERE Auto_id = {4}", event_name, eventtype, event_start_date, event_end_date, autoid);
                var res = otms.ExecuteQuery(updatequery);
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
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        //************************************************* CREATE EVENT END *************************************************//




        //************************************************* REGISTER PLAYERS START *************************************************//

        public ActionResult getAllRegisterPlayers(string teamid = null)
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("EXEC Sp_getPlayerprofile @Teamid='{0}'", teamid);
                q = q.Replace("''", "NULL");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllTeams_New()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT Teamid,Teamname FROM Competition_Team");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult getBowlingTypeMaster()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT * FROM BOWLINGTYPE");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertRegisterPlayers(string FSA_ID, string name, string uid, string category, string batting_type, string battingtype_id, string bowling_type, string bowlingtype_id, string role, string pace_spin, string bowlingtype_groupid, string dob, string Gender)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Failed";
            try
            {
                if (!string.IsNullOrWhiteSpace(uid))
                {
                    DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM PLAYERPROFILE WHERE UID='{0}'", uid));
                    if (dt.Rows.Count > 0)
                    {
                        return Json(Result = "Exist", JsonRequestBehavior.AllowGet);
                    }
                }
                string BowlingTypeGroupId, PaceOrSpin;
                if (!string.IsNullOrWhiteSpace(bowlingtype_id) && bowlingtype_id != "null")
                {
                    var dt = otms.GetDataTable(string.Format("SELECT * FROM BOWLINGTYPE WHERE BowlingTypeID={0}", bowlingtype_id));
                    BowlingTypeGroupId = dt.Rows[0]["GroupName"].ToString();
                    PaceOrSpin = dt.Rows[0]["PaceorSpin"].ToString();
                }
                else
                {
                    BowlingTypeGroupId = "null";
                    PaceOrSpin = "null";
                }
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string insertquery = string.Format("INSERT INTO PLAYERPROFILE(FSA_ID, PlayerName, Proficency, UID, AgeCategory, League, BattingType, BowlingType, Role, PaceorSpin, DOB, BowlingTypeId, BattingTypeid, BowlingTypeGroupID,InsertedTime,InsertedBy,Gender) VALUES('{0}', '{1}', '{2}', '{3}', '{4}', '{5}', '{6}', '{7}', '{8}', '{9}', '{10}', '{11}', '{12}', '{13}','{14}',{15},{16})", FSA_ID, name, "'null'", uid, category, "'null'", batting_type, bowling_type, role, PaceOrSpin, dob, bowlingtype_id, battingtype_id, BowlingTypeGroupId, formattedDateTime, UserId, Gender);
                insertquery = insertquery.Replace("'null'", "NULL");
                var ds = otms.ExecuteQuery(insertquery);
                if (ds)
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

        public ActionResult UpdateRegisterPlayersDetails(string player_id, string name, string uid, string category, string batting_type, string battingtype_id, string bowling_type, string bowlingtype_id, string role, string pace_spin, string bowlingtype_groupid, string dob, string fsaId, string gender)
        {
            string Result = "Failed";

            try
            {
                string BowlingTypeGroupId, PaceOrSpin;
                if (!string.IsNullOrWhiteSpace(bowlingtype_id) && bowlingtype_id != "null")
                {
                    var dt = otms.GetDataTable(string.Format("SELECT * FROM BOWLINGTYPE WHERE BowlingTypeID={0}", bowlingtype_id));
                    BowlingTypeGroupId = dt.Rows[0]["GroupName"].ToString();
                    PaceOrSpin = dt.Rows[0]["PaceorSpin"].ToString();
                }
                else
                {
                    BowlingTypeGroupId = "null";
                    PaceOrSpin = "null";
                }
                string updatequery = string.Format("UPDATE PlayerProfile SET PlayerName = '{0}', UID = '{1}', AgeCategory = '{2}', BattingType = '{3}', BowlingType='{4}', Role='{5}', PaceorSpin = '{6}', DOB='{7}', BowlingTypeId = '{8}', BattingTypeid = '{9}', BowlingTypeGroupID = '{10}', FSA_ID='{12}',GENDER='{13}' WHERE PlayerId = {11}", name, uid, category, batting_type, bowling_type, role, PaceOrSpin, dob, bowlingtype_id, battingtype_id, BowlingTypeGroupId, player_id, fsaId, gender);
                updatequery = updatequery.Replace("'null'", "NULL");
                var res = otms.ExecuteQuery(updatequery);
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
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        //************************************************* REGISTER PLAYERS END *************************************************//


        //************************************************* CREATE CAMP START *************************************************//

        public ActionResult getAllCamps()
        {
            var ds = new DataTable();
            string q;
            try
            {
                //q = string.Format("SELECT * FROM Camp_Master cm LEFT JOIN ROLE_MASTER rm ON cm.Assigned_To = rm.Id");
                q = string.Format("EXEC SP_AdminModule @REPORTID=6");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult getAllPlayerNames()
        {
            DataSet table = new DataSet();
            string selectquery;
            try
            {
                selectquery = "EXEC SP_MatchFixtures @ReportID = 2";
                table = otms.GetDataSet(selectquery);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(table.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult getPlayersForEditCamps(int campid)
        {
            var ds = new DataTable();
            string selectquery;
            try
            {
                selectquery = string.Format("EXEC SP_MatchFixtures @ReportID = 5, @campid = {0}", campid);
                ds = otms.GetDataTable(selectquery);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertCamp(string event_camptype, string event_campname, string support_role, string staffs, string event_playeruid, string venuename, string zoneid, string agecategory, string startdate, string enddate, string centre, string location, string Gender, bool createSessions = false)
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            string Result = "Failed";
            string Result_1 = "Success";
            string[] playeruid_Array = event_playeruid.Split(',');

            try
            {
                string seasonId = otms.GetSingleValue("SELECT ID FROM CURRENTSEASON");
                string insertCamp_Mast = string.Format("INSERT INTO Camp_Master(Camp_Name, SupportRole, Event_id, User_ID, SupportStaff,Zone,Venue,AgeCategory,StartDate,EndDate,Center,Location,Gender,SEASONID) OUTPUT INSERTED.CampId VALUES('{0}', '{1}', '{2}', {3}, '{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}','{12}','{13}')", event_campname.Replace("'", "|"), support_role, null, userId, staffs, zoneid, null, agecategory, startdate, enddate, centre.Replace("'", "|"), null, Gender, seasonId);
                insertCamp_Mast = insertCamp_Mast.Replace("'undefined'", "NULL");
                insertCamp_Mast = insertCamp_Mast.Replace("''", "NULL");
                insertCamp_Mast = insertCamp_Mast.Replace("|", "''");
                string query_campid = otms.GetSingleValue(insertCamp_Mast);
                foreach (string array in playeruid_Array)
                {
                    string playername = otms.GetSingleValue(string.Format("SELECT PlayerName FROM PLAYERPROFILE WHERE UID = '{0}'", array));
                    string insertCamp_Part = string.Format("INSERT INTO Camp_Participants(CampId, Player_UID, PlayerName) VALUES({0}, '{1}', '{2}')", query_campid, array, playername.Replace("'", "''"));
                    var ds = otms.ExecuteQuery(insertCamp_Part);
                    if (ds)
                    {
                        Result = "Success";

                    }
                    else
                    {
                        Result_1 = "Error";
                    }
                }
                if (createSessions && !string.IsNullOrWhiteSpace(startdate) && !string.IsNullOrWhiteSpace(enddate) && !string.IsNullOrWhiteSpace(query_campid))
                {
                    DateTime StartDate = DateTime.ParseExact(startdate, "yyyy-MM-dd", CultureInfo.InvariantCulture).Date.AddHours(9);
                    DateTime EndDate = DateTime.ParseExact(enddate, "yyyy-MM-dd", CultureInfo.InvariantCulture).Date.AddHours(9);
                    int days = (Int32)(EndDate - StartDate).TotalDays;
                    for (int i = 0; i <= days; i++)
                    {
                        CreateMultipleSessions(query_campid, "day " + (i + 1), support_role, staffs, event_playeruid, agecategory, StartDate.AddDays(i).Date.AddHours(9).ToString("yyyy-MM-dd"));
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(new { Result = Result, Result1 = Result_1 }, JsonRequestBehavior.AllowGet);
        }
        public void CreateMultipleSessions(string campid, string sessionName, string Supportrole, string Supportuser, string playerId, string AgeCategory, string date)
        {
            try
            {
                Userlogin userlogin = new Userlogin();
                string userId = userlogin.GetUserID().ToString();
                string[] PlayersArr = playerId.Split(',');
                if (Convert.ToInt32(otms.GetSingleValue("SELECT COUNT(*) FROM SESSION_MASTER WHERE  camp_id=" + campid + " AND Session_Name=" + "'" + sessionName + "'")) == 0)
                {
                    string query = string.Format("INSERT INTO SESSION_MASTER(USER_ID,CAMP_ID,SESSION_NAME,ASSIGN_ROLE,ASSIGN_USER,SessionDate,AgeCategory) OUTPUT INSERTED.SESSIONID VALUES({0},'{1}','{2}','{3}','{4}','{5}','{6}')", userId, campid, sessionName, Supportrole, Supportuser, date, AgeCategory);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("''", "NULL");
                    string SessionId = otms.GetSingleValue(query);
                    if (!string.IsNullOrWhiteSpace(SessionId))
                    {
                        if (!string.IsNullOrWhiteSpace(Supportrole))
                        {
                            var insertStaff = otms.ExecuteQuery(string.Format("EXEC SP_Insert_Session_supportstaff @SESSIONID={0},@Assign_Role='{1}',@Assign_User ='{2}'", SessionId, Supportrole, Supportuser));
                        }
                        foreach (string item in PlayersArr)
                        {
                            try
                            {
                                string player = otms.GetSingleValue(string.Format("SELECT PLAYERNAME FROM PLAYERPROFILE WHERE UID='{0}'", item));
                                string Insertquery = string.Format("INSERT INTO SESSION_PARTICIPANTS(SESSIONID,Player_UID,Player_Name,Attendance)VALUES({0},'{1}','{2}',1)", SessionId, item, player);
                                var dataresult = otms.ExecuteQuery(Insertquery);
                            }
                            catch (Exception ex)
                            {
                                throw ex;
                            }
                        }
                    }

                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public ActionResult UpdateCampDetails(int camp_id, string player_uid, string role, string staff, string venuename, string zoneid, string center, string location, string sdate, string edate, string campname, string Gender)
        {
            string Result = "Failed";

            if (string.IsNullOrWhiteSpace(player_uid))
            {
                return Json(Result, JsonRequestBehavior.AllowGet);
            }
            string[] PlayersArr = player_uid.Split(',');
            var DeletePlayers = otms.ExecuteQuery(string.Format("DELETE FROM CAMP_PARTICIPANTS WHERE CampId={0}", camp_id));
            var CampmasterUpdate = otms.ExecuteQuery(string.Format("UPDATE Camp_Master SET SUPPORTROLE = '{0}',SUPPORTSTAFF = '{1}',Zone='{3}',Venue='{4}',Center='{5}',Location='{6}',startdate='{7}',enddate='{8}',CAMP_NAME='{9}',Gender='{10}' WHERE CampId={2} ", role, staff, camp_id, zoneid, null, center.Replace("'", "''"), location, sdate, edate, campname.Replace("'", "''"), Gender));
            if (!DeletePlayers || !CampmasterUpdate)
            {
                return Json(Result, JsonRequestBehavior.AllowGet);
            }

            foreach (string item in PlayersArr)
            {
                try
                {

                    string player = otms.GetSingleValue(string.Format("SELECT PLAYERNAME FROM PLAYERPROFILE WHERE UID='{0}'", item));
                    string Insertquery = string.Format("INSERT INTO CAMP_PARTICIPANTS(CampId,Player_UID,PlayerName)VALUES({0},'{1}','{2}')", camp_id, item, player);
                    var dataresult = otms.ExecuteQuery(Insertquery);
                    if (dataresult)
                    {
                        Result = "Success";
                    }
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        public ActionResult GetCampRoles(string Role)
        {
            try
            {
                string selectquery = string.Format("select * from TBL_USER where ROLE in ({0})", Role);
                DataTable table = otms.GetDataTable(selectquery);
                return Json(table.ToJson(), JsonRequestBehavior.AllowGet);

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        //************************************************* CREATE CAMP END *************************************************//

        public ActionResult ShowFixtures()
        {
            try
            {
                string selectquery = "EXEC SP_MatchFixtures @ReportID = 1";
                DataSet table = otms.GetDataSet(selectquery);
                return Json(table.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }

        public ActionResult getCompetitionTeams(int compid)
        {
            try
            {
                DataTable dt = new DataTable();
                string selectquery = string.Format("select ID,Name,CT.Compid from Clubs C LEFT JOIN Competition_Team CT ON CT.Teamid=C.ID WHERE CT.Compid='{0}'", compid);
                dt = otms.GetDataTable(selectquery);
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        public ActionResult InsertNewFixtures(int compid, int teamAid, int teamBid, string teamAname, string teamBname, int stadiumid, string stadiumName, string date, string time, int matchtypeid, string matchtype, string matchstatus)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Failed";
            string Hometeamlogo = "https://d27i8b90nps4in.cloudfront.net/wordpresswidget/images/default-team-logo.png";
            string Awayteamlogo = "https://d27i8b90nps4in.cloudfront.net/wordpresswidget/images/default-team-logo.png";
            try
            {
                string MatchDate = "";
                if (date != "")
                {
                    DateTime Date = DateTime.Parse(date);
                    MatchDate = Date.ToString("d MMM yyyy");
                }
                else
                {
                    MatchDate = "";
                }
                DateTime InsertedDate = DateTime.Now;
                string formattedDateTime = InsertedDate.ToString("yyyy-MM-dd HH:mm:ss");
                string insertquery = string.Format("Insert INTO Matches(MatchDate,FirstBattingTeamID,SecondBattingTeamID,FirstBattingTeamName,SecondBattingTeamName,GroundID,GroundName,CompetitionID,MatchTypeID,MatchTime,MatchName,HomeTeamLogo,AwayTeamLogo,MatchStatus,InsertedTime,InsertedBy)VALUES('{0}',{1},{2},'{3}','{4}',{5},'{6}',{7},{8},'{9}','{10}','{11}','{12}','{13}','{14}',{15})", MatchDate, teamAid, teamBid, teamAname, teamBname, stadiumid, stadiumName, compid, matchtypeid, time, teamAname + " VS " + teamBname, Hometeamlogo, Awayteamlogo, matchstatus, formattedDateTime, UserId);
                insertquery = insertquery.Replace("''", "NULL").Replace("'undefined'","NULL").Replace("'null'","NULL");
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
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult UpdateFixturesInsert(int matchid, int compid, int teamAid, int teamBid, string teamAname, string teamBname, int stadiumid, string stadiumName, string date, int matchtypeid, string matchtype, string time, string Status)
        {
            var table = new DataTable();
            string Result = "Failed";

            try
            {
                string MatchDate = "";
                if (date != "")
                {
                    DateTime Date = DateTime.Parse(date);
                    MatchDate = Date.ToString("d MMM yyyy");
                }
                else
                {
                    MatchDate = "";
                }
                string updatequery = string.Format("UPDATE Matches SET MatchDate='{0}',FirstBattingTeamID={1},SecondBattingTeamID={2},FirstBattingTeamName='{3}',SecondBattingTeamName='{4}',GroundID={5},GroundName='{6}',CompetitionID={7},MatchTypeID={8},MatchTime='{9}',MatchName='{10}',MatchStatus='{12}' where MatchID={11}", MatchDate, teamAid, teamBid, teamAname, teamBname, stadiumid, stadiumName, compid, matchtypeid, time, teamAname + " VS " + teamBname, matchid, Status);
                string isFixture = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM ASSIGN_FIXTURES WHERE MATCHID={0}", matchid));
                if (isFixture != "0")
                {
                    var updateAssign = otms.ExecuteQuery(string.Format("UPDATE ASSIGN_FIXTURES SET MatchDate='{0}',TEAMA='{1}',TEAMB='{2}',GROUND='{3}',CompetitionID={4},MatchTime='{5}',MatchName='{6}' where MatchID={7}", MatchDate, teamAname, teamBname, stadiumName, compid, time, teamAname + " VS " + teamBname, matchid));
                }
                updatequery = updatequery.Replace("''", "NULL");
                var res = otms.ExecuteQuery(updatequery);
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

        //SESSION START

        public ActionResult GetPlayersSession()
        {
            try
            {
                string selectquery = "EXEC SP_MatchFixtures @ReportID = 2";
                DataSet table = otms.GetDataSet(selectquery);
                return Json(table.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        public ActionResult InsertNewSession(string sessionName, string playerId, string campid, string Supportrole, string Supportuser, string Startdate, string AgeCategory, string assignusers = null, string activity = null, string fitnessactivity = null, string Enddate = null, string assignroles = null)
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            string Result = "Failed";
            string[] PlayersArr = playerId.Split(',');
            if (Convert.ToInt32(otms.GetSingleValue("SELECT COUNT(*) FROM SESSION_MASTER WHERE  camp_id=" + campid + " AND Session_Name=" + "'" + sessionName + "'")) == 0)
            {
                string query = string.Format("INSERT INTO SESSION_MASTER(USER_ID,CAMP_ID,SESSION_NAME,ASSIGN_ROLE,ASSIGN_USER,SessionDate,AgeCategory) OUTPUT INSERTED.SESSIONID VALUES({0},'{1}','{2}','{3}','{4}','{5}','{6}')", userId, campid, sessionName, Supportrole, Supportuser, Startdate, AgeCategory);
                query = query.Replace("''", "NULL");
                string SessionId = otms.GetSingleValue(query);
                if (!string.IsNullOrWhiteSpace(Supportrole))
                {
                    var insertStaff = otms.ExecuteQuery(string.Format("EXEC SP_Insert_Session_supportstaff @SESSIONID={0},@Assign_Role='{1}',@Assign_User ='{2}'", SessionId, Supportrole, Supportuser));
                }
                foreach (string item in PlayersArr)
                {
                    try
                    {
                        string player = otms.GetSingleValue(string.Format("SELECT PLAYERNAME FROM PLAYERPROFILE WHERE UID='{0}'", item));
                        string Insertquery = string.Format("INSERT INTO SESSION_PARTICIPANTS(SESSIONID,Player_UID,Player_Name,Attendance)VALUES({0},'{1}','{2}',1)", SessionId, item, player);
                        var dataresult = otms.ExecuteQuery(Insertquery);
                        if (dataresult)
                        {
                            Result = "Success";
                        }
                    }
                    catch (Exception ex)
                    {
                        Result = "Error";
                        throw ex;
                    }
                }
            }
            else
            {
                Result = "Exist";
            }

            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetPlayersFromCamp(string campid)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                //string q = string.Format("SELECT cm.CAMPID,cp.PlayerName,cp.Player_UID AS UID,PF.AgeCategory FROM CAMP_MASTER CM LEFT JOIN Camp_Participants CP on Cm.CampId = CP.CampId Left Join PlayerProfile PF on pf.UID=cp.Player_UID WHERE cm.CAMPID ={0}", campid);
                string q = string.Format("SELECT * FROM (SELECT cm.CAMPID,PF.PlayerName,cp.Player_UID AS UID,PF.AgeCategory FROM CAMP_MASTER CM LEFT JOIN Camp_Participants CP on Cm.CampId = CP.CampId Left Join PlayerProfile PF on pf.UID=cp.Player_UID  WHERE cm.CAMPID ={0} ) v WHERE V.PlayerName IS NOT NULL", campid);

                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetTestEntry()
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT T.*,U.USERNAME,U.FULLNAME,R.Name AS ROLE_NAME FROM TBL_TESTENTRY T JOIN TBL_USER U ON T.UserId=U.USERID JOIN ROLE_MASTER R ON R.Id=T.Assign_to WHERE T.UserId={0}", userId);
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getTestItem(string id)
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT T.*,U.USERNAME,U.FULLNAME,R.Name AS ROLE_NAME FROM TBL_TESTENTRY T JOIN TBL_USER U ON T.UserId=U.USERID JOIN ROLE_MASTER R ON R.Id=T.Assign_to WHERE T.Formid={0}", id);
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetSessionMaster(string camp)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                //string q = string.Format("SELECT S.*,R.NAME AS ROLE,U.USERNAME,C.CAMP_NAME FROM SESSION_MASTER S JOIN ROLE_MASTER R ON R.ID=S.ASSIGN_ROLE JOIN TBL_USER U ON U.USERID=S.ASSIGN_USER LEFT JOIN CAMP_MASTER C ON C.CAMPID=S.CAMP_ID WHERE S.User_ID={0}", UserId);
                string q = string.Format("SELECT ROW_NUMBER() OVER (ORDER BY S.SessionId ASC) AS RowNumber,S.*,convert(varchar,s.SessionDate,20) as date,convert(varchar,s.EndDate,20) as enddateNew,(SELECT CategoryName FROM [Fn_UserCampJoin](S.ASSIGN_USER) ) AS USERNAME,C.CAMP_NAME FROM SESSION_MASTER S JOIN TBL_USER U ON U.USERID=S.User_ID LEFT JOIN CAMP_MASTER C ON C.CAMPID=S.CAMP_ID where S.Camp_ID={0} ORDER by s.SessionDate ASC", camp);
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetPlayersForEditSession(string campid, string sessionid)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataSet();
            try
            {
                string q = string.Format(" EXEC SP_MatchFixtures @REPORTID=4,@CAMPID={0},@SESSIONID={1}", campid, sessionid);
                ds = otms.GetDataSet(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult UpdateSessionParticipants(string playerId, string Sessionid, string assignroles, string assignusers, string SessionDate, string sessionname)
        {
            string Result = "Failed";

            if (string.IsNullOrWhiteSpace(playerId))
            {
                return Json(Result, JsonRequestBehavior.AllowGet);
            }
            string[] PlayersArr = playerId.Split(',');
            var DeletePlayers = otms.ExecuteQuery(string.Format("DELETE SESSION_PARTICIPANTS WHERE SESSIONID={0}", Sessionid));
            var updatequery = otms.ExecuteQuery(string.Format("UPDATE Session_Master set Assign_Role='{0}',Assign_User='{1}',SessionDate='{3}',Session_Name='{4}' where SessionId={2}", assignroles, assignusers, Sessionid, SessionDate, sessionname));
            if (!DeletePlayers)
            {
                return Json(Result, JsonRequestBehavior.AllowGet);
            }

            foreach (string item in PlayersArr)
            {
                try
                {
                    string player = otms.GetSingleValue(string.Format("SELECT PLAYERNAME FROM PLAYERPROFILE WHERE UID='{0}'", item));
                    string Insertquery = string.Format("INSERT INTO SESSION_PARTICIPANTS(SESSIONID,Player_UID,Player_Name)VALUES({0},'{1}','{2}')", Sessionid, item, player);
                    var dataresult = otms.ExecuteQuery(Insertquery);
                    if (dataresult)
                    {
                        Result = "Success";
                    }
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetSessionStaffRoles(int campid)
        {

            DataSet table = new DataSet();
            try
            {
                string selectRoles = string.Format("EXEC Sp_GetCampSupport_User @campid={0}", campid);
                table = otms.GetDataSet(selectRoles);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(table.ToJson(), JsonRequestBehavior.AllowGet);
        }

        /**COMP TEAM**/
        public ActionResult GetCompetitionTeam()
        {
            try
            {
                string selectquery = "EXEC SP_MatchFixtures @ReportID=3";
                DataSet tbl = otms.GetDataSet(selectquery);
                return Json(tbl.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public ActionResult InsertCompetitionTeam(int CompId, string teamarray)
        {
            string Result = "Failed";
            try
            {
                string deletequery = "DELETE FROM Competition_Team where Compid=" + CompId;
                var res = otms.ExecuteQuery(deletequery);
                try
                {
                    dynamic Teamarr = JsonConvert.DeserializeObject(teamarray);
                    foreach (dynamic teams in Teamarr)
                    {
                        int TeamId = teams.TeamID;
                        string TeamName = teams.TeamName;
                        try
                        {
                            string insertquery = string.Format("Insert INTO Competition_Team(Compid,TeamId,TeamName)VALUES({0},{1},'{2}')", CompId, TeamId, TeamName);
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
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            catch (Exception ex) { throw ex; }

            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        /**COMP SQUAD**/
        public ActionResult GetCompetitionSquad()
        {
            try
            {
                string selectquery = "EXEC SP_MatchFixtures @ReportID=3";
                DataSet table = otms.GetDataSet(selectquery);
                return Json(table.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public ActionResult InsertCompetitionSquad(int compid, int teamid, string playerarry)
        {
            string Result = "Failed";
            try
            {
                string deletequery = "DELETE from CompetitionSquad where Competitionid=" + compid + " and Teamid=" + teamid;
                var query = otms.ExecuteQuery(deletequery);
                try
                {
                    dynamic PlayerArr = JsonConvert.DeserializeObject(playerarry);
                    foreach (dynamic players in PlayerArr)
                    {
                        int PlayerId = players.PlayerId;
                        string PlayerName = players.PlayerName;
                        try
                        {
                            string insertquery = string.Format("INSERT INTO CompetitionSquad (Competitionid,Teamid,PlayerId,PlayerName)VALUES({0},{1},{2},'{3}')", compid, teamid, PlayerId, PlayerName);
                            var res = otms.ExecuteQuery(insertquery);
                            if (res)
                            {
                                Result = "Success";
                            }
                        }
                        catch (Exception ex)
                        {
                            throw ex;
                        }
                    }
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }

        //************************************************* VENUES START *************************************************//

        public ActionResult getAllVenues()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT * FROM STADIUM");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertVenues(string stadium_name, string city, string FSA__ID)
        {

            string Result = "Failed";
            string country_id = "4";

            try
            {
                string insertquery = string.Format("INSERT INTO STADIUM(StadiumName, City, CountryId, StadiumDescription, FSA_ID) VALUES('{0}', '{1}', '{2}', '{3}', '{4}')", stadium_name, city, country_id, stadium_name, FSA__ID);
                insertquery = insertquery.Replace("'null'", "NULL");
                var ds = otms.ExecuteQuery(insertquery);
                if (ds)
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

        public ActionResult UpdateVenuesDetails(string stadium_id, string stadium_name, string city, string fsa_id)
        {
            string Result;
            string country_id = "4";

            try
            {
                string updatequery = string.Format("UPDATE STADIUM SET StadiumName = '{0}', City = '{1}', CountryId = '{2}', StadiumDescription = '{3}', FSA_ID='{4}' WHERE StadiumId = {5}", stadium_name, city, country_id, stadium_name, fsa_id, stadium_id);
                updatequery = updatequery.Replace("'null'", "NULL");
                var res = otms.ExecuteQuery(updatequery);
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
            return Json(Result, JsonRequestBehavior.AllowGet);
        }


        //************************************************* VENUES END *************************************************//

        //************************************************* CREATE TEAM START *************************************************//

        public ActionResult getAllTeams()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT * FROM CLUBS");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertTeams(string team_name, string team_name_prefix, int FSA__ID)
        {
            string Result = "Failed";
            int country_id = 4;
            int isInternational = 0;

            try
            {
                string insertquery = string.Format("INSERT INTO CLUBS(Name, Prefix, CountryId, isIntl, ShortName, FSA_ID) VALUES('{0}', '{1}', '{2}', '{3}', '{4}', '{5}')", team_name, team_name_prefix, country_id, isInternational, team_name, FSA__ID);
                insertquery = insertquery.Replace("'null'", "NULL");
                var ds = otms.ExecuteQuery(insertquery);
                if (ds)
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

        public ActionResult UpdateTeamsDetails(string team_id, string team_name, string team_prefix, string fsa_id)
        {
            string Result;

            try
            {
                string updatequery = string.Format("UPDATE CLUBS SET Name = '{0}', Prefix = '{1}', ShortName = '{2}', FSA_ID='{3}' WHERE ID = {4}", team_name, team_prefix, team_name, fsa_id, team_id);
                updatequery = updatequery.Replace("'null'", "NULL");
                var res = otms.ExecuteQuery(updatequery);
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
            return Json(Result, JsonRequestBehavior.AllowGet);
        }


        //************************************************* CREATE TEAM END *************************************************//

        //=============================================Competition===================================
        public ActionResult ShowCompetition()
        {
            try
            {
                string selectquery = "Select * from Competition";
                DataTable tbl = otms.GetDataTable(selectquery);
                return Json(tbl.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public ActionResult InsertNewCompetition(string compname, string matchtype, int matchtypeid, int Fsacompid, string agecategory, int gender)
        {
            string Result = "Failed";
            try
            {
                string seasonId = otms.GetSingleValue("SELECT ID FROM CURRENTSEASON");
                string InsertQuery = string.Format("INSERT INTO COMPETITION(NAME,MATCHTYPE,MATCHTYPEID,FSA_COMPID,AGECATEGORY,GENDER,SEASON)VALUES('{0}','{1}',{2},{3},'{4}',{5},'{6}')", compname, matchtype, matchtypeid, Fsacompid, agecategory, gender, seasonId);
                var res = otms.ExecuteQuery(InsertQuery);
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
        public ActionResult UpdateCompetitionInsert(int compid, string compname, int fsacompid, string matchtype, int matchtypeid, string agecategory, int gender, string Season)
        {
            string Result = "Failed";
            try
            {
                string UpdateQuery = string.Format("UPDATE Competition SET  Name='{0}',MatchType='{1}',Matchtypeid={2},FSA_CompID={3},Agecategory='{4}',Gender={5},SEASON='{7}' WHERE CompId={6}", compname, matchtype, matchtypeid, fsacompid, agecategory, gender, compid, Season);
                var updateRes = otms.ExecuteQuery(UpdateQuery);
                if (updateRes)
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
        public ActionResult getTFPReport()
        {
            try
            {
                string selectquery = "EXEC [SP_MasterAdmin] @REPORTID=7,@COMPID=4,@Role='BATTING'";
                DataTable tbl = otmsCloud.GetDataTable(selectquery);
                return Json(tbl.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public JsonResult PostCommentTFR(int id, string isExclude, string comments)
        {
            try
            {
                string InsertQuery = string.Empty;
                string Result = "Error";
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                if ((otmsCloud.GetSingleValue(string.Format("SELECT COUNT(*) FROM FORMSTOREMOVE WHERE FORMAUTOID={0}", id))) == "0")
                {
                    InsertQuery = string.Format("INSERT INTO FORMSTOREMOVE(FORMAUTOID,TIMESTAMP,ISEXCLUDE,COMMENT) VALUES ({0},'{1}',{2},'{3}')", id, formattedDateTime, isExclude, comments);
                }
                else
                {
                    InsertQuery = string.Format("UPDATE FORMSTOREMOVE SET TIMESTAMP='{0}',ISEXCLUDE={1},COMMENT='{2}' WHERE FORMAUTOID={3}", formattedDateTime, isExclude, comments, id);
                }
                var res = otmsCloud.ExecuteQuery(InsertQuery);
                if (res)
                {
                    Result = "Success";
                }
                return Json(Result, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public JsonResult MedicStaffReport(int Report, int? Userid)
        {
            string q;
            try
            {
                if (Report.ToString() == "2")
                {
                    var ds = new DataSet();
                    q = string.Format("EXEC SP_AdminModule @REPORTID=4,@USERID='{0}'", Userid).Replace("'0'", "NULL");
                    ds = otms.GetDataSet(q);
                    return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
                }
                else
                {
                    var dt = new DataTable();
                    q = string.Format("EXEC SP_MEDICSTAFFREPORT @REPORTID={0},@USERID='{1}'", Report, Userid);
                    dt = otms.GetDataTable(q);
                    return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
                }

            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        public JsonResult SCoachFullReport(string user = null)
        {
            var ds = new DataSet();
            string q;
            try
            {
                q = string.Format("EXEC SP_MEDICSTAFFREPORT @REPORTID=6,@userid='{0}'", user).Replace("'0'", "NULL");
                ds = otms.GetDataSet(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.Tables[0].ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllUsers()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT * FROM TBL_USER");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult PlayerDetails(string Age, string Gender)
        {
            var ds = new DataTable();
            try
            {
                string AgeCategory = "";
                if (!string.IsNullOrWhiteSpace(Age))
                {
                    string[] AgeSplit = Age.Split(',');
                    AgeCategory = "(";
                    for (int i = 0; i < AgeSplit.Length; i++)
                    {
                        if (AgeSplit.Length - 1 == i)
                        {
                            AgeCategory += "AgeCategory LIKE '%" + AgeSplit[i] + "%' )";
                        }
                        else
                        {
                            AgeCategory += "AgeCategory LIKE '%" + AgeSplit[i] + "%' OR ";
                        }
                    }
                    //AgeCategory = AgeCategory.TrimEnd(',');
                }
                ds = otms.GetDataTable(string.Format("SELECT UID,PlayerName,AgeCategory FROM playerprofile where  {0} and Gender={1}", AgeCategory, Gender));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCentre(int id)
        {
            var dt = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM CENTREMASTER WHERE ZONE ={0}", id);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult CoachReportData()
        {
            var dt = new DataSet();
            try
            {
                //string q = string.Format("SELECT DA.*,CM.Camp_Name,DM.Name,TU.USERNAME,TU.FULLNAME,CONVERT(varchar, da.InsertedTime,20)[InsertedTimeN],CONVERT(varchar, da.Date,23)DateN FROM DailyActivityReportMaster DA JOIN Camp_Master CM ON CM.CampId=DA.Campid JOIN DivisionMaster DM ON DM.ID=DA.Zone JOIN TBL_USER TU ON TU.USERID=DA.Userid WHERE DA.Status=1");
                string q = string.Format("EXEC SP_MASTERADMIN @REPORTID = 8");
                dt = otms.GetDataSet(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getActivityReport(string id)
        {
            DataTable dt1 = new DataTable();
            DataTable dt2 = new DataTable();
            DataSet ds = new DataSet();
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                string q = (string.Format("SELECT DA.*,CM.Camp_Name,DM.Name,TU.USERNAME,TU.FULLNAME,CONVERT(varchar, da.InsertedTime,20)[InsertedTimeN],CONVERT(varchar, da.Date,23)DateN FROM DailyActivityReportMaster DA JOIN Camp_Master CM ON CM.CampId=DA.Campid JOIN DivisionMaster DM ON DM.ID=DA.Zone JOIN TBL_USER TU ON TU.USERID=DA.Userid WHERE DA.Autoid={0}", id));
                dt1 = otms.GetDataTable(q);
                if (dt1.Rows.Count > 0)
                {
                    string q1 = (string.Format("SELECT * FROM DAILYACTIVITY WHERE ID={0}", id));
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
        public JsonResult getAllZones()
        {
            var dt = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM DIVISIONMASTER");
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult addZone(string Zone, string Year)
        {
            string Result = "Error";
            try
            {
                int MaxCount = Convert.ToInt32(otms.GetSingleValue(string.Format("SELECT MAX(ID) FROM DIVISIONMASTER")));
                MaxCount++;
                string q = string.Format("INSERT INTO DIVISIONMASTER(ID,NAME,YEAR) VALUES({0},'{1}','{2}')", MaxCount, Zone.Replace("'", "''"), Year);
                var dt = otms.ExecuteQuery(q);
                if (dt)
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
        public JsonResult UpdateZone(int Id, string Zone, string Year)
        {
            string Result = "Error";
            try
            {
                string q = string.Format("UPDATE DIVISIONMASTER SET NAME='{1}',YEAR='{2}' WHERE ID={0}", Id, Zone.Replace("'", "''"), Year);
                var dt = otms.ExecuteQuery(q);
                if (dt)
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
        public JsonResult DeleteCamp(string id)
        {
            string Result = "Error";
            try
            {
                string q = string.Format("EXEC CampDelete @campid={0}", id);
                var res = otms.ExecuteQuery(q);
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
        public JsonResult DeleteSession(string id)
        {
            string Result = "Error";

            try
            {
                bool res = false;
                DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM SESSION_MASTER WHERE SESSIONID={0}", id));
                var res2 = otms.ExecuteQuery(string.Format("DELETE FROM SESSION_PARTICIPANTS WHERE SESSIONID={0}", id));
                if (res2)
                {
                    string q = string.Format("DELETE FROM SESSION_MASTER WHERE SESSIONID={0}", id);
                    res = otms.ExecuteQuery(q);
                }
                if (res && res2)
                {
                    if (dt.Rows.Count > 0)
                    {
                        string Campid = dt.Rows[0]["Camp_ID"].ToString();
                        DataTable ndt = otms.GetDataTable(string.Format("SELECT * FROM SESSION_MASTER WHERE CAMP_ID={0} ORDER BY SESSIONDATE ASC", Campid));
                        int count = 1;
                        foreach (DataRow row in ndt.Rows)
                        {
                            string oldName = row["Session_Name"].ToString();
                            string oldId = row["SessionId"].ToString();
                            if (ContainsNumber(oldName))
                            {
                                string replaced = ReplaceNumbers(oldName, count);
                                bool isReplaced = otms.ExecuteQuery(string.Format("UPDATE SESSION_MASTER SET SESSION_NAME='{0}' WHERE SESSIONID={1}", replaced, oldId));
                                if (isReplaced)
                                {
                                    count++;
                                }
                            }

                        }
                    }
                    Result = "Success";
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);

        }
        static bool ContainsNumber(string input)
        {
            return Regex.IsMatch(input, @"\d+");
        }
        public JsonResult DeleteRegisteredPlayer(string playerId)
        {
            string Result = "Error";
            try
            {
                var res = otms.ExecuteQuery(string.Format("DELETE FROM PLAYERPROFILE WHERE PLAYERID={0}", playerId));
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
        public JsonResult GetSessionFilters()
        {
            var dt = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_MASTERADMIN @REPORTID=9");
                dt = otms.GetDataSet(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCampFilters()
        {
            var dt = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_MASTERADMIN @REPORTID=11");
                dt = otms.GetDataSet(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult DeleteTestEntry(string id)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            string Result = "Failed";
            try
            {
                string insertquery = string.Format("EXEC Sp_DeleteTests @ID = {0},@USER={1}", id, UserId);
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
        public ActionResult SubmitFormValue(string id)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            string Result = "Failed";
            try
            {
                string insertquery = string.Format("UPDATE FORM_DESC_VALUES SET SHOWSTATUS=1 WHERE AUTOID={0}", id);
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
        public JsonResult GetDatesInjuryReport()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_PhysioReport] @REPORTID=2");
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetSummaryInjuryReport(string month)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_PhysioReport] @REPORTID=1,@YEARMONTH='{0}'", month, UserId);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getTestTrials(string formid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM TestFormCheckBox WHERE FORMID={0}", formid);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult SaveTrial(string Formid, string Trials, string Checkbox, string Value, string Param, string Group, string Action, string Lap, int Count, string Disable)
        {
            string Result = "Error";
            bool res = false;
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                if (otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TestFormCheckBox WHERE USERID={0} AND COLUMNNAME='{1}' AND FORMID={2} AND ColumnWithGroup='{3}'", UserId, Param, Formid, Param + Group)) == "0")
                {
                    string q = string.Format("INSERT INTO TestFormCheckBox(FormId,Userid, ColumnName, Value, Trials, Checkbox, ColumnWithGroup,Action,Lap,TrialCount,GroupName,Disable) VALUES({0},{1},'{2}','{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}')", Formid, UserId, Param, Value.Replace("'", "|"), Trials, Checkbox, Param + Group, Action, Lap, Count, Group, Disable);
                    q = q.Replace("''", "NULL");
                    q = q.Replace("'null'", "NULL");
                    q = q.Replace("'undefined'", "NULL");
                    q = q.Replace("|", "''");
                    res = otms.ExecuteQuery(q);
                }
                else
                {
                    string q = string.Format("UPDATE TestFormCheckBox SET Value='{0}',Trials='{1}',CHECKBOX='{2}',Action='{7}',lap='{8}',TrialCount='{9}',GroupName='{10}',Disable='{11}' WHERE USERID={3} AND COLUMNNAME='{4}' AND FORMID={5} AND ColumnWithGroup='{6}'", Value.Replace("'", "|"), Trials, Checkbox, UserId, Param, Formid, Param + Group, Action, Lap, Count, Group, Disable);
                    q = q.Replace("''", "NULL");
                    q = q.Replace("'null'", "NULL");
                    q = q.Replace("'undefined'", "NULL");
                    q = q.Replace("|", "''");
                    res = otms.ExecuteQuery(q);
                }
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
        public JsonResult getCurrentInjured()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_PhysioReport] @REPORTID=3");
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getSessionsToggle(string camp)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_MASTERADMIN @REPORTID=13,@CAMPID={0}", camp);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getDisabledColumns(string testId)
        {
            var dt = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM [TestFormCheckBox] WHERE FORMID={0} AND DISABLE=1", testId);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult UpdateTestCheckboxColumn(string json)
        {
            string Result = "Success";
            try
            {
                dynamic Data = JsonConvert.DeserializeObject(json);
                foreach (var item in Data)
                {
                    string v = item["newName"];
                    if (!string.IsNullOrWhiteSpace(v))
                    {
                        string f = item["id"];
                        DataTable r = otms.GetDataTable(string.Format("SELECT * FROM TestFormCheckBox WHERE FORMID={0} AND COLUMNNAME='{1}'", f, item["oldName"]));
                        //bool e = checkForDupEnreies(v, f);
                        if ((r.Rows.Count > 0))
                        {
                            foreach (DataRow row in r.Rows)
                            {
                                string o = item["oldName"];
                                string n = item["newName"];
                                string grpCol = row["ColumnWithGroup"].ToString();
                                string replaced = grpCol.Replace(o, n);
                                var Autoid = row["Autoid"];
                                bool res = otms.ExecuteQuery(string.Format("UPDATE TestFormCheckBox SET COLUMNNAME='{0}',COLUMNWITHGROUP='{1}' WHERE AUTOID={2}", n, replaced, Autoid));
                                if (!res)
                                {
                                    return Json("Error");
                                }
                            }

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
        //    public bool checkForDupEnreies(string name, string f)
        //    {
        //        string r = otms.GetSingleValue(string.Format("SELECT Parameters FROM Tbl_TestEntry WHERE FORMID={0}", f));
        //        string[] d = r.Split(',');
        //        for(int i = 0; i < d.Length; i++)
        //        {
        //            if (string.Equals(name, d[i]))
        //            {
        //                return false;
        //            }
        //        }
        //        return true;
        //    }
        [HttpGet]
        public JsonResult getPlayerStats(string recordtype, string compid)
        {
            var ds = new DataSet();
            try
            {
                string query = string.Format("EXEC [SP_GETOTMS_PLAYERSTATS] @RECORDTYPE = '{0}',@COMPID = '{1}'", recordtype, compid);
                ds = fsa.GetDataSet(query);
                var result = new
                {
                    Teams = ds.Tables[0].ToJson(),
                    Bowling = ds.Tables[1].ToJson(),
                    Fielding = ds.Tables[2].ToJson(),
                };
                return Json(result, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        static string ReplaceNumbers(string input, int number)
        {
            return Regex.Replace(input, @"\d+", number.ToString());
        }
        public JsonResult GetCoachCampSummary(string id)
        {
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_AdminModule @REPORTID=1,@USERID='{0}'", id);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getAttendanceReport(string camp)
        {
            var dt = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_AdminModule @REPORTID=2,@CAMPID='{0}'", camp);
                dt = otms.GetDataSet(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getBreakupScoach(string id)
        {
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_AdminModule @REPORTID=3,@USERID='{0}'", id);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getDashboardSelector(string id)
        {
            var dt = new DataTable();
            try
            {
                string q = string.Format("EXEC SP_AdminModule @REPORTID=5,@USERID='{0}'", id);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getSessionBreakupl(string c)
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("EXEC SP_AdminModule @REPORTID=7,@campid='{0}'", c);
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult DivisionBreakup(string z)
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("EXEC SP_AdminModule @REPORTID=8,@Zoneid='{0}'", z);
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getAllSeasons()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT * FROM SEASONMASTER ORDER BY ID DESC");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult SyncPlayersSession(string camp, string session)
        {
            try
            {
                string Result = "Success";
                DataTable A = otms.GetDataTable(string.Format("SELECT * FROM CAMP_PARTICIPANTS WHERE CAMPID={0}", camp));
                DataTable B = otms.GetDataTable(string.Format("SELECT * FROM SESSION_PARTICIPANTS WHERE SESSIONID={0}", session));

                var playerIdsA = A.AsEnumerable().Select(row => row.Field<string>("Player_UID"));
                var playerIdsB = B.AsEnumerable().Select(row => row.Field<string>("Player_UID"));

                // Find PlayerIds in B that are not present in A
                var playerIdsNotInA = playerIdsA.Except(playerIdsB);
                foreach (var playerId in playerIdsNotInA)
                {
                    string p = otms.GetSingleValue(string.Format("SELECT PLAYERNAME FROM PLAYERPROFILE WHERE UID='{0}'", playerId));
                    bool res = otms.ExecuteQuery(string.Format("INSERT INTO SESSION_PARTICIPANTS (SESSIONID,PLAYER_UID,PLAYER_NAME,ATTENDANCE) VALUES ('{0}','{1}','{2}','1')", session, playerId, p));
                    if (!res)
                    {
                        return Json("Error");
                    }
                }

                return Json(Result);
            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        public JsonResult syncSessions(string camp)
        {
            try
            {
                DataTable campData = otms.GetDataTable(string.Format("SELECT * FROM Camp_Master WHERE CampId={0}", camp));
                string Players = otms.GetSingleValue(string.Format("SELECT STUFF((SELECT ',' + Player_UID FROM Camp_Participants WHERE CampId = {0} FOR XML PATH('')), 1, 2, '') AS Player_UID_List", camp));
                DataTable lastSession = otms.GetDataTable(string.Format("SELECT TOP 1 * from Session_Master where Camp_ID={0} ORDER by SessionId DESC", camp));
                if (lastSession.Rows.Count > 0)
                {
                    string support_role = campData.Rows[0]["SupportRole"].ToString();
                    string staffs = campData.Rows[0]["SupportStaff"].ToString();
                    string agecategory = campData.Rows[0]["AgeCategory"].ToString();
                    string sessionEnddate = lastSession.Rows[0]["SessionDate"].ToString();
                    string enddate = campData.Rows[0]["EndDate"].ToString();
                    DateTime lastSessionDate = DateTime.Parse(sessionEnddate);
                    DateTime EndDate = DateTime.Parse(enddate);
                    int days = (Int32)(EndDate - lastSessionDate).TotalDays;
                    int sessionDays = int.Parse(otms.GetSingleValue(string.Format("SELECT COUNT(*) from Session_Master where Camp_ID={0}", camp)));
                    for (int i = 1; i <= days; i++)
                    {
                        sessionDays = sessionDays + 1;
                        CreateMultipleSessions(camp, "day " + sessionDays, support_role, staffs, Players, agecategory, lastSessionDate.AddDays(i).Date.AddHours(9).ToString("yyyy-MM-dd"));
                    }
                }
                else
                {
                    string support_role = campData.Rows[0]["SupportRole"].ToString();
                    string staffs = campData.Rows[0]["SupportStaff"].ToString();
                    string agecategory = campData.Rows[0]["AgeCategory"].ToString();
                    string startdate = campData.Rows[0]["StartDate"].ToString();
                    DateTime StartDate = DateTime.Parse(startdate);
                    string enddate = campData.Rows[0]["EndDate"].ToString();
                    DateTime EndDate = DateTime.Parse(enddate);
                    int days = (Int32)(EndDate - StartDate).TotalDays;
                    int sessionDays = int.Parse(otms.GetSingleValue(string.Format("SELECT COUNT(*) from Session_Master where Camp_ID={0}", camp)));
                    for (int i = 0; i <= days; i++)
                    {
                        sessionDays = sessionDays + 1;
                        CreateMultipleSessions(camp, "day " + sessionDays, support_role, staffs, Players, agecategory, StartDate.AddDays(i).Date.AddHours(9).ToString("yyyy-MM-dd"));
                    }
                }
                return Json("Success");
            }
            catch (Exception ex)
            {
                return Json(ex.Message);
            }
        }
        public ActionResult EnableUser(string id)
        {
            var dt = new DataTable();
            string Result = "Failed";
            try
            {
                string insertquery = string.Format("UPDATE TBL_USER SET ACTIVE=1 WHERE USERID = {0}", id);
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

            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult getAgeCategory()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT * FROM MASTERTABLE");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getInactiveUsers()
        {
            var ds = new DataTable();
            string q;
            try
            {
                q = string.Format("SELECT TU.*,RM.NAME AS RoleName,CONVERT(varchar,tu.LastLogin,106) as LastLoginDate from TBL_USER TU JOIN Role_Master RM ON RM.Id=TU.ROLE where DATEADD(MONTH,-2,lastlogin)>lastlogin OR lastlogin is NULL and INTERNALCLIENT not in (1) AND TU.ACTIVE=1 ORDER by TU.LastLogin DESC");
                ds = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetNotifications()
        {
            DataTable dt = new DataTable();
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                if (!string.IsNullOrWhiteSpace(UserId))
                {
                    dt = otms.GetDataTable(string.Format("SELECT *,Convert(varchar,date,0)as DateFormatted FROM NOTIFICATIONS WHERE USERID IN (0,{0})", UserId));
                }
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch(Exception ex)
            {
                throw ex;
            }
        }
        [HttpPost]
        public JsonResult SendNotification(string title, string message, int user, string link)
        {
            string Result = "Failed";
            try
            {
                DateTime InsertedDate = DateTime.Now;
                string formattedDateTime = InsertedDate.ToString("yyyy-MM-dd HH:mm:ss");
                string insertquery = string.Format("INSERT INTO Notifications (UserID,Title,[Description],[Date],[Read],[Link]) VALUES ('{0}','{1}','{2}','{3}','{4}','{5}')", user, title.Replace("'", "''"), message.Replace("'","''"), formattedDateTime, 0, link.Replace("'", "''"));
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

            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        [HttpPost]
        public JsonResult MarkAsRead(int ID, bool All)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Failed";
            try
            {
                string insertquery = string.Format("UPDATE Notifications SET [READ]=1 WHERE ID='{0}'", ID);
                if (All)
                {
                    insertquery = string.Format("UPDATE Notifications SET [READ]=1 WHERE UserId='{0}'", UserId);
                }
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

            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult SetFormLock(string id,string lockValue)
        {
            var dt = new DataTable();
            string Result = "Failed";
            try
            {
                string insertquery = string.Format("UPDATE Form_desc_Values SET FormLock='{0}' WHERE Autoid = {1}", lockValue,id);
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

            return Json(Result, JsonRequestBehavior.AllowGet);
        }
    }

}