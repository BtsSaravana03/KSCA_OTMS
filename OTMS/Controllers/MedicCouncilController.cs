using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;
using System.Web.UI.WebControls.WebParts;
using System.Web.WebPages;
using static System.Net.WebRequestMethods;

namespace OTMS.Controllers
{
    public class MedicCouncilController : Controller
    {
        MasterDAL otms = new MasterDAL("OTMS");
        // GET: MedicCouncil
        public ActionResult Dashboard()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11"))
                {
                    return View();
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
        public ActionResult PhysioEvaluate()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult PhysioForm()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult PhysioCampPlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult Assessment()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult ViewCoachReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11" || RoleID == "3"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult PlayerReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) /*&& (RoleID == "9" || RoleID == "10" || RoleID == "2")*/)
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult WellnessReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11" || RoleID == "3"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }

        public ActionResult WellnessReportMen()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11" || RoleID == "3"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult WellnessReportPlayer()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11" || RoleID == "3"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }

        public ActionResult WellnessReportPlayerMen()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11" || RoleID == "3"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult FormGenerator()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult Report()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "2"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult PlayerAssessmentReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "2"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult EvaluatePlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult DailyOutputForm()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "9" || RoleID == "10" || RoleID == "11"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult RehabUploads()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11" || RoleID == "10"))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult TestVideoUploads()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11" || RoleID == "10"))
            {
                GetB2AuthTokenJSON();
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult PlayerDietPlan()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11" || RoleID == "10"))
            {
                GetB2AuthTokenJSON();
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult InjuryProne()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11" || RoleID == "10"))
            {
                GetB2AuthTokenJSON();
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult NutritionReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11" || RoleID == "10"))
            {
                GetB2AuthTokenJSON();
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult NutritionReportPlayer()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            if (((!string.IsNullOrWhiteSpace(RoleID)) && (!string.IsNullOrWhiteSpace(UserId))) && (RoleID == "11" || RoleID == "10"))
            {
                GetB2AuthTokenJSON();
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }
        }
        public ActionResult GetRegisteredPlayers()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("select Playername,UID from RegisteredPlayers");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetTests(string campid = null)
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string Gender = otms.GetSingleValue(string.Format("SELECT GENDER FROM CAMP_MASTER WHERE CAMPID={0}", campid));
                if (!string.IsNullOrEmpty(Gender) || Gender != "undefined")
                {
                    string q = string.Format("SELECT * FROM TBL_TESTENTRY WHERE ASSIGN_TO=10 AND (GENDER={0} OR Gender=3) ORDER by TestOrder asc", Gender, RoleID);
                    ds = otms.GetDataTable(q);
                }


            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetTestForms()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataSet();
            try
            {
                string q;
                if (RoleID == "2")
                {
                    q = string.Format("EXEC SP_MedicStaffReport @REPORTID=4");
                }
                else
                {
                    q = string.Format("EXEC SP_MASTERADMIN @REPORTID=5,@ROLEID={0},@userid={1}", RoleID, UserId);
                }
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
        public ActionResult TestValuesUpdate(string value, string column, string UID, string player, int formid, int campid, string session)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string Result = "Error";
            string query = string.Empty;
            try
            {

                var formValueCheck = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TEST_DESC_VALUES WHERE USERID={0} AND FORMID={1} AND KSCA_ID='{2}' AND CAMPID={3} AND SESSION='{4}'", UserId, formid, UID, campid, session));
                if (Convert.ToInt32(formValueCheck) == 0)
                {
                    query = string.Format("INSERT INTO TEST_DESC_VALUES(USERID,FORMID,SHOWSTATUS,KSCA_ID,CAMPID,SESSION," + column + ",TEST_DESC_V1,ASSIGNED_TO) VALUES ({0},{1},1,'{2}',{3},'{4}','{5}','{6}',{7})", UserId, formid, UID, campid, session, value, player, RoleID);
                }
                else if (Convert.ToInt32(formValueCheck) == 1)
                {
                    query = string.Format("UPDATE TEST_DESC_VALUES SET {5}='{6}' WHERE USERID={0} AND FORMID={1} AND KSCA_ID='{2}' AND CAMPID={3} AND SESSION='{4}'", UserId, formid, UID, campid, session, column, value);
                }
                var res = otms.ExecuteQuery(query);
                if (res)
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
        public ActionResult GetTestFormsBind(int formid, int campid, string session)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT *,CONVERT(VARCHAR,FORMDATE,23) AS Date,DBO.GETPROFICIENCYBYUID(KSCA_ID) as Proficiency FROM TEST_DESC_VALUES WHERE USERID={0} AND FORMID={1} AND CAMPID={2} AND SESSION='{3}'", UserId, formid, campid, session);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetReportTable(int formid, int campid, string session)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                string q;
                if (RoleID == "2")
                {
                    q = string.Format("EXEC SP_MedicStaffReport @REPORTID=5,@Formids ={0},@session={1},@campid={2}", formid, session, campid);
                }
                else
                {
                    string dbCols = string.Empty;
                    DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM TBL_TESTENTRY WHERE FORMID={0}", formid));
                    if (dt.Rows.Count > 0)
                    {
                        dbCols = dt.Rows[0]["DbColumns"].ToString();
                        bool isOrder = (bool)dt.Rows[0]["IsOrder"];
                        if (string.IsNullOrWhiteSpace(dbCols) && !isOrder)
                        {
                            string isGrp = dt.Rows[0]["IsGroup"].ToString();
                            if (isGrp == "False")
                            {
                                string Params = dt.Rows[0]["Parameters"].ToString();
                                if (!string.IsNullOrWhiteSpace(Params))
                                {
                                    string[] split = Params.Split(',');
                                    dbCols = GetNumberOfParams(split.Length + 1);
                                }
                            }
                            else if (isGrp == "True")
                            {
                                string Group = dt.Rows[0]["GroupName"].ToString().Replace("|", ",");
                                if (!string.IsNullOrWhiteSpace(Group))
                                {
                                    string[] split = Group.Split(',');
                                    dbCols = GetNumberOfParams(split.Length + 1);
                                }
                            }

                        }
                    }
                    q = string.Format("EXEC SP_GetReportSC @InputString='{4}',@Formids ={0},@session={1},@campid={2},@Userid={3}", formid, session, campid, UserId, dbCols);
                }
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }


        public string GetNumberOfParams(int n)
        {
            string value = string.Empty;
            for (int i = 1; i < n; i++)
            {
                if (i == n - 1)
                {
                    value += i;
                }
                else
                {
                    value += i + ",";
                }
            }
            return value;
        }
        public JsonResult GetTestComments(int id)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT * FROM TestReportComments WHERE FormId={0}", id));
            }
            catch
            {

            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult TextFieldRetAutoid(string FormName, string data, string dataVal, int FORMID, string category, string ShowStatus, string KscaUid, string MatchId, string Campid)
        {
            string Result = "";
            string Autoid = string.Empty;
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
                insertquery2 = string.Format("Insert into Form_desc_Values(FormName,createdby,FORMID," + data + ",Category,Showstatus,KSCA_ID,MATCHID,SUBMITTEDTIME,Campid) OUTPUT INSERTED.AUTOID VALUES('{0}',{1},{2},{3},'{4}',{5},'{6}','{7}','{8}','{9}')", FormName, UserId, FORMID, dataVal, category, ShowStatus, KscaUid, MatchId == null ? "NULL" : MatchId, formattedDateTime, Campid);
                insertquery2 = insertquery2.Replace("'null'", "null").Replace("''", "NULL");
                string res2 = otms.GetSingleValue(insertquery2);
                ///FOR RETURN To PLAY
                if (FORMID.ToString() == "22")
                {
                    string RTP = otms.GetSingleValue(string.Format("SELECT FORM_DESC_V151 from Form_desc_Values WHERE AUTOID={0}", res2));
                    if (RTP == "YES" && ShowStatus == "1")
                    {
                        var r = otms.ExecuteQuery(string.Format("UPDATE Form_desc_Values SET FORM_DESC_V301 = 'YES' WHERE CAMPID={0} and FORMID=21 AND KSCA_ID='{1}'", Campid, KscaUid));
                    }
                }

                if (!string.IsNullOrWhiteSpace(res2))
                {
                    Result = "Success";
                    Autoid = res2;
                }
                else
                    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(new { Result = Result, Autoid = Autoid }, JsonRequestBehavior.AllowGet);
        }
        public ActionResult getFormCalculation(int Autoid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_MasterMedicCouncil] @REPORTID=2,@AUTOID={0}", Autoid);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetSummary()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_MasterMedicCouncil] @REPORTID=3");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult GetReportForPlayer(int aid, int ab, int am, int c, int f, int mt, int se)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataSet();
            try
            {
                string q = string.Format("EXEC SP_getCounsellingscores @Autoid={0},@ability={1},@achivement={2},@Commitment={3},@Focus={4},@Mental={5},@self={6}", aid, ab, am, c, f, mt, se);
                ds = otms.GetDataSet(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCamps()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT CampId AS ID,Camp_Name AS NAME FROM Camp_Master WHERE (SupportStaff LIKE ''+'{0}'+',%' or SupportStaff LIKE ''+'{0}'+'' or SupportStaff LIKE '%,'+'{0}'+',%' or SupportStaff LIKE '%,'+'{0}'+'')", UserId));
            }
            catch
            {

            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCampPlayers(int campid)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("select CP.CampId,cp.Player_UID,cp.PlayerName,PP.Gender,PP.AgeCategory from Camp_Participants CP LEFT JOIN PlayerProfile PP on PP.UID=CP.Player_UID where CampId={0}", campid));
            }
            catch
            {

            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetWellnessSummary(string fromDate, string toDate)
        {
            var ds = new DataSet();
            int maxWeek = 0;
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                DataTable dt = otms.GetDataTable(string.Format("EXEC SP_WellnessCheck @REPORTID=3,@USERID={0}", UserId));
                DataTable dtDaily = otms.GetDataTable(string.Format("EXEC SP_WellnessCheck @REPORTID=10,@USERID={0}", UserId));
                string Query = string.Format("EXEC SP_WellnessCheck @REPORTID=8 ,@USERID={0},@FromDate='{1}',@Todate='{2}'", UserId, fromDate, toDate);
                Query = Query.Replace("''", "NULL");
                DataTable dt2 = otms.GetDataTable(Query);
                DataTable NewDt = new DataTable();
                //NewDt.Columns.Add("UID");
                //NewDt.Columns.Add("PlayerName");
                //NewDt.Columns.Add("Userid");
                //NewDt.Columns.Add("StrengthTotal");
                //NewDt.Columns.Add("ConditioningTotal");
                //NewDt.Columns.Add("BattingTotal");
                //NewDt.Columns.Add("BowlingTotal");
                //NewDt.Columns.Add("FieldingTotal");
                //NewDt.Columns.Add("WeekTotal");
                //int minWeek = int.MaxValue;

                //DataView view = new DataView(dt2);
                //DataTable distinctValues = view.ToTable(true, "UID", "PlayerName", "Userid");
                //for (int i = 0; i < distinctValues.Rows.Count; i++)
                //{
                //    NewDt.Rows.Add();
                //    NewDt.Rows[i]["UID"] = distinctValues.Rows[i]["UID"];
                //    NewDt.Rows[i]["PlayerName"] = distinctValues.Rows[i]["PlayerName"];
                //    NewDt.Rows[i]["Userid"] = distinctValues.Rows[i]["Userid"];
                //}
                //foreach (DataRow dr in dt2.Rows)
                //{
                //    int Rn = int.Parse(dr["Rn"].ToString());
                //    //int Rn = dr.Field<int>("Rn");
                //    minWeek = Math.Min(minWeek, Rn);
                //    maxWeek = Math.Max(maxWeek, Rn);
                //}
                //for (int i = 0; i < maxWeek; i++)
                //{
                //    int val = i + 1;
                //    NewDt.Columns.Add("Strength Week " + val);
                //    NewDt.Columns.Add("Conditioning Week " + val);
                //    NewDt.Columns.Add("Batting Week " + val);
                //    NewDt.Columns.Add("Bowling Week " + val);
                //    NewDt.Columns.Add("Fielding Week " + val);
                //    NewDt.Columns.Add("Week " + val + " Total");
                //}


                //for (int i = 0; i < dt2.Rows.Count; i++)
                //{

                //    for (int j = 0; j < dt2.Rows.Count; j++)
                //    {
                //        if (dt2.Rows[i]["UID"].ToString() == dt2.Rows[j]["UID"].ToString())
                //        {
                //            foreach (DataRow it in NewDt.Rows)
                //            {
                //                if (it["UID"].ToString() == dt2.Rows[j]["UID"].ToString())
                //                {
                //                    it["Strength Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["StrengthWeek"];
                //                    it["Conditioning Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["RunningWeek"];
                //                    it["Batting Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["BattingWeek"];
                //                    it["Bowling Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["BowlingWeek"];
                //                    it["Fielding Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["FieldingthWeek"];
                //                    it["Week " + dt2.Rows[j]["Rn"] + " Total"] = dt2.Rows[j]["WeekLoad"];
                //                }
                //            }
                //        }
                //    }
                //}
                ds.Tables.Add(dt);
                ds.Tables.Add(dt2);
                ds.Tables.Add(dtDaily);
            }

            catch (Exception ex)
            {
                throw ex;
            }
            return Json(new { Table = ds.ToJson(), MaxWeek = maxWeek }, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetWellnessSummaryPlayer(string UserId)
        {
            var dt = new DataTable();
            try
            {
                //dt = otms.GetDataTable(string.Format("EXEC [SP_WellnessCheck] @REPORTID=1,@userid={0}",UserId));
                //dt = otms.GetDataTable(string.Format("EXEC SP_WellnessCheck @REPORTID =5,@USERID ={0},@YearMonth='{1}'", UserId, year));
                dt = otms.GetDataTable(string.Format("EXEC SP_WellnessCheck @REPORTID =12,@USERID ={0}", UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetComment(string id, string col)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT * FROM TestReportComments WHERE TESTID={0} AND COLUMNNAME='{1}'", id, col));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult AddComment(string id, string col, string comment, string formid, string uid)
        {
            string Result = "Error";
            try
            {
                string Count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TESTREPORTCOMMENTS WHERE TESTID={0} AND COLUMNNAME='{1}'", id, col));
                string Query = "";
                if (Count == "1")
                {
                    Query = string.Format("UPDATE TESTREPORTCOMMENTS SET COMMENT='{2}' WHERE TESTID={0} AND COLUMNNAME='{1}'", id, col, comment);
                }
                else
                {
                    Query = string.Format("INSERT INTO TESTREPORTCOMMENTS(TestId,ColumnName,Comment,formid,uid) VALUES ({0},'{1}','{2}',{3},'{4}')", id, col, comment, formid, uid);
                }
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
        public JsonResult TestComments(string cid, string sid, string tid)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT TC.*,PP.PLAYERNAME FROM TESTCOMMENTS TC JOIN PLAYERPROFILE PP ON PP.UID=TC.UID WHERE TC.TESTID={0} AND TC.CAMPID={1} AND TC.SESSIONID={2}", tid, cid, sid));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult UpdateCommentToDb(string campid, string sessionid, string comment, string testid, string UID)
        {
            string Result = "Error";
            try
            {
                string Count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TESTCOMMENTS WHERE TESTID={0} AND CAMPID={1} AND SESSIONID={2} and UID='{3}'", testid, campid, sessionid, UID));
                string Query = "";
                if (Count == "1")
                {
                    Query = string.Format("UPDATE TESTCOMMENTS SET COMMENT='{4}' WHERE TESTID={0} AND CAMPID={1} AND SESSIONID={2} and UID='{3}'", testid, campid, sessionid, UID, comment.Replace("'", "''"));
                }
                else
                {
                    Query = string.Format("INSERT INTO TESTCOMMENTS(TESTID,COMMENT,CAMPID,SESSIONID,UID) VALUES ({0},'{1}','{2}',{3},'{4}')", testid, comment.Replace("'", "''"), campid, sessionid, UID);
                }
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
        public JsonResult UpdateCommentToDbNew(string campid, string sessionid, string comment, string testid, string UID)
        {
            string Result = "Error";
            try
            {
                string Count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TESTCOMMENTS WHERE TESTID={0} AND CAMPID={1} AND SESSIONID={2} and UID='{3}'", testid, campid, sessionid, UID));
                string Query = "";
                if (Count == "1")
                {
                    Query = string.Format("UPDATE TESTCOMMENTS SET OTHERCOMMENT='{4}' WHERE TESTID={0} AND CAMPID={1} AND SESSIONID={2} and UID='{3}'", testid, campid, sessionid, UID, comment.Replace("'", "''"));
                }
                else
                {
                    Query = string.Format("INSERT INTO TESTCOMMENTS(TESTID,OTHERCOMMENT,CAMPID,SESSIONID,UID) VALUES ({0},'{1}','{2}',{3},'{4}')", testid, comment.Replace("'", "''"), campid, sessionid, UID);
                }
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
        public JsonResult GetPlayerDetails(string uid, string campid, string sessionid)
        {
            var ds = new DataSet();
            try
            {
                var dt = otms.GetDataTable(string.Format("EXEC SP_MASTERADMIN @REPORTID=12,@UID='{0}'", uid));
                ds = otms.GetDataSet(string.Format("EXEC [SP_S&CPlayerReport] @uid='{0}',@reportid=1,@CAMPID={1},@SESSIONID={2}", uid, campid, sessionid));
                ds.Tables[3].Columns.Add("Param", typeof(string));
                foreach (DataRow item in ds.Tables[3].Rows)
                {
                    string Col = item["TestCol"].ToString().Replace("V", "");
                    string Formid = item["FormId"].ToString().Replace("V", "");
                    string getVal = otms.GetSingleValue(string.Format("SELECT {0} FROM TEST_DESC_NAME WHERE FORMID={1}", Col, Formid));
                    if (!string.IsNullOrWhiteSpace(getVal))
                    {
                        item["Param"] = getVal;
                    }
                }
                ds.Tables.Add(dt);
                //ds.Merge(ds1);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllZones()
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT * FROM DIVISIONMASTER"));
            }
            catch
            {

            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetPlayerAssessmentData(string campid, string sessionid, string uid)
        {
            //var ds = new DataSet();
            var ds = new DataTable();
            try
            {
                //DataTable dt = otms.GetDataTable(string.Format("SELECT PLAYERASSESSMENTDATA.*,DM.NAME AS ZoneName FROM PLAYERASSESSMENTDATA JOIN DIVISIONMASTER DM ON DM.ID=ZONE WHERE UID='{0}'", uid));
                ds = otms.GetDataTable(string.Format("SELECT * FROM PLAYERASSESSMENTCAMPDETAILS WHERE CAMPID={0} AND SESSIONID={1} AND UID='{2}'", campid, sessionid, uid));
                //ds.Tables.Add(dt);
                //ds.Tables.Add(dt1);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        [ValidateInput(false)]
        public JsonResult GenerateReport(string camp, string session, string UID, string PlayerKeyfindings, string PlayerPrespective, string PlayerFindings, string TestFindingsPre, string TestFindingsPer, string TestFindingsNftc)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Success";
            try
            {
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                //string Table1Count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PLAYERASSESSMENTDATA WHERE UID='{0}'", UID));
                //if (Table1Count == "0")
                //{
                //    var res = otms.ExecuteQuery(string.Format("INSERT INTO PLAYERASSESSMENTDATA (UID,WEIGHT,HEIGHT,ZONE,TRAINING,INJURY,OBSERVATIONS,USERID) VALUES('{0}','{1}','{2}','{3}','{4}','{5}','{6}','{7}')", UID, PlayerWeight, PlayerHeight, PlayerZone, PlayerTraining, PlayerInjury, PlayerObservations, UserId).Replace("'undefined'", "NULL").Replace("''", "NULL"));
                //    if (!res)
                //    {
                //        return Json(Result, JsonRequestBehavior.AllowGet);
                //    }
                //}
                //else
                //{
                //    var res = otms.ExecuteQuery(string.Format("UPDATE PLAYERASSESSMENTDATA SET WEIGHT='{0}',HEIGHT='{1}',ZONE='{2}',TRAINING='{3}',INJURY='{4}',OBSERVATIONS='{5}',USERID={6} WHERE UID='{7}'", PlayerWeight, PlayerHeight, PlayerZone, PlayerTraining, PlayerInjury, PlayerObservations, UserId, UID).Replace("'undefined'", "NULL").Replace("''", "NULL"));
                //    if (!res)
                //    {
                //        return Json(Result, JsonRequestBehavior.AllowGet);
                //    }
                //}
                string Table2Count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PLAYERASSESSMENTCAMPDETAILS WHERE UID='{0}' AND CAMPID={1} AND SESSIONID={2} AND USERID={3}", UID, camp, session, UserId));
                if (Table2Count == "0")
                {
                    var res = otms.ExecuteQuery(string.Format("INSERT INTO PLAYERASSESSMENTCAMPDETAILS (USERID,CAMPID,SESSIONID,UID,KEYFINDINGS,COMMENTS,INSERTEDDATE,TESTFINDINGS,TestFindingsPre,TestFindingsPer,TestFindingsNftc) VALUES('{0}','{1}','{2}','{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}')", UserId, camp, session, UID, PlayerKeyfindings.Replace("\r\n", "<br/>"), PlayerPrespective.Replace("\r\n", "<br/>"), formattedDateTime, PlayerFindings.Replace("\r\n", "<br/>"), TestFindingsPre.Replace("\r\n", "<br/>"), TestFindingsPer.Replace("\r\n", "<br/>"), TestFindingsNftc.Replace("\r\n", "<br/>")).Replace("'undefined'", "NULL").Replace("''", "NULL"));
                    if (!res)
                    {
                        return Json(Result, JsonRequestBehavior.AllowGet);
                    }
                }
                else
                {
                    var res = otms.ExecuteQuery(string.Format("UPDATE PLAYERASSESSMENTCAMPDETAILS SET KEYFINDINGS='{0}',COMMENTS='{1}',INSERTEDDATE='{2}',TESTFINDINGS='{7}',TestFindingsPre='{8}',TestFindingsPer='{9}',TestFindingsNftc='{10}' WHERE USERID='{3}' AND CAMPID='{4}' AND SESSIONID='{5}' AND UID='{6}'", PlayerKeyfindings.Replace("\r\n", "<br/>"), PlayerPrespective.Replace("\r\n", "<br/>"), formattedDateTime, UserId, camp, session, UID, PlayerFindings.Replace("\r\n", "<br/>"), TestFindingsPre.Replace("\r\n", "<br/>"), TestFindingsPer.Replace("\r\n", "<br/>"), TestFindingsNftc.Replace("\r\n", "<br/>")).Replace("'undefined'", "NULL").Replace("''", "NULL"));
                    if (!res)
                    {
                        return Json(Result, JsonRequestBehavior.AllowGet);
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getPlayerReportTable(int gender)
        {
            var ds = new DataTable();
            try
            {
                ds = otms.GetDataTable(string.Format("SELECT * FROM PLAYERREPORTTABLE WHERE GENDER={0}", gender));

            }
            catch
            {

            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetTestValues(int id, string UID, string camp, string session)
        {
            var ds = new DataSet();
            try
            {
                DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM TBL_TESTENTRY WHERE formid={0}", id));
                DataTable dt1 = otms.GetDataTable(string.Format("SELECT * FROM TEST_DESC_NAME WHERE formid={0}", id));
                DataTable dt2 = otms.GetDataTable(string.Format("SELECT * FROM TEST_DESC_Values WHERE formid={0} AND KSCA_ID ='{1}' AND CAMPID={2} AND SESSION={3}", id, UID, camp, session));

                ds.Tables.Add(dt);
                ds.Tables.Add(dt1);
                ds.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetBenchmark(string gender, string UID)
        {
            var ds = new DataTable();
            try
            {
                DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM playerreporttable WHERE gender={0}", gender));
                for (int i = 0; i < dt.Rows.Count; i++)
                {
                    int Formid = Convert.ToInt32(dt.Rows[i]["TestId"]);
                    DataTable Benchmark = otms.GetDataTable(string.Format("SP_GetPlayerReportBenchMark @FormID={0},@UID='{1}'", Formid, UID));
                    for (int j = 0; j < Benchmark.Rows.Count; j++)
                    {
                        string BTitle = Benchmark.Rows[j]["BENCHMARK"].ToString();

                        if (string.IsNullOrWhiteSpace(BTitle))
                        {
                            string Col = Benchmark.Rows[j]["ColumnName"].ToString();
                            string Bench = otms.GetSingleValue(string.Format("SELECT {1} FROM TEST_DESC_NAME WHERE FORMID={0}", Formid, Col));
                            Benchmark.Rows[j]["BENCHMARK"] = Bench;
                        }
                    }
                    ds.Merge(Benchmark);
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetSesionMaster()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_MASTERADMIN @REPORTID=10,@USERID={0}", UserId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetSesionMasterReport(string id)
        {
            DataSet ds = new DataSet();
            try
            {
                //string Query = string.Format("EXEC Sp_OTMS_APP @REPORTID=8,@SESSIONID={0}",id);
                string Query = string.Format("SELECT *,CONVERT(VARCHAR,SessionDate,0) AS StartDate FROM SESSION_MASTER WHERE SESSIONID={0}", id);
                DataTable dt = otms.GetDataTable(Query);
                DataTable dt2 = otms.GetDataTable(string.Format("select * from Session_Participants LEFT jOIN AttendanceMaster ON Id=Attendance WHERE SessionID={0}", id));
                DataTable dt3 = otms.GetDataTable(string.Format("SELECT * FROM CAMP_MASTER JOIN DIVISIONMASTER ON ZONE=ID WHERE CAMPID={0}", dt.Rows[0]["Camp_ID"]));
                DataTable dt4 = otms.GetDataTable(string.Format("SELECT SS.*,CASE WHEN TU.FULLNAME IS NULL OR TU.FULLNAME='null' THEN TU.USERNAME ELSE TU.FULLNAME END AS NAME,RM.Name AS ROLE FROM SESSION_SUPPORTSTAFF SS LEFT JOIN TBL_USER TU ON TU.USERID=SS.StaffUsers LEFT JOIN Role_Master RM ON RM.Id=SS.StaffRole WHERE SS.SessionId={0}", id));
                ds.Tables.Add(dt);
                ds.Tables.Add(dt2);
                ds.Tables.Add(dt3);
                ds.Tables.Add(dt4);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getAllUser()
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT * FROM TBL_USER");
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAgeGender(string id)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT Gender,Agecategory FROM TBL_USER WHERE USERID={0}", id);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getOtherSummary(string id)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT *,Convert(varchar,date,109)as DateNew FROM PLAYERWORKLOAD WHERE USERID={0} AND SAVESTATUS=1", id);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getPlayerEntryMonths(string id)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_WellnessCheck @REPORTID =6,@USERID ={0}", id);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult getMenPlayerEntryMonths(string id)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_WellnessCheckMen @REPORTID =6,@USERID ={0}", id);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetDailyStatus(string date)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_WellnessCheck @REPORTID =11,@USERID ={0},@Todate='{1}'", UserId, date);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetMenDailyStatus(string date)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_WellnessCheckMen @REPORTID =11,@USERID ={0},@Todate='{1}'", UserId, date);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCampsForPhysio()
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("select * from Camp_Master where SupportStaff LIKE '%{0}%'", UserId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetSessionForPhysio(string Campid)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataSet ds = new DataSet();
            try
            {
                string Query = string.Format("select * from Session_Master where Camp_ID={0} and Assign_User LIKE '%{1}%'", Campid, UserId);
                DataTable dt = otms.GetDataTable(Query);
                DataTable dt2 = otms.GetDataTable(string.Format("select * from Camp_Participants where CampId={0}", Campid));
                ds.Tables.Add(dt);
                ds.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetPhysioEntries(string Camp, string Session, string Date)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT PO.*,SM.Session_Name,CAST(PO.Timing as Varchar) Time,CAST(PO.Date as Varchar) StartDate,DM.Name as ZoneName,TU.FULLNAME as ReportedBy FROM PHYSIODAILYOUTPUT PO JOIN Session_Master SM on SM.SessionId=PO.SessionId JOIN DivisionMaster DM on DM.ID=PO.ZONE JOIN TBL_USER TU on Tu.USERID=PO.SUBMITTEDBY WHERE PO.CAMPID={0} AND PO.SESSIONID={1} AND PO.DATE='{2}' AND PO.SUBMITTEDBY={3}", Camp, Session, Date, UserId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetPhysioInjuredPlayers(string Camp, string Session, string Date)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT PIP.*,PP.PlayerName FROM PhysioPlayerInjury PIP JOIN PlayerProfile PP ON PP.UID=PIP.UID WHERE PIP.CAMPID={0} AND PIP.SESSIONID={1} AND PIP.DATE='{2}' AND USERID={3}", Camp, Session, Date, UserId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult UpdatePhysioInjury(string Camp, string Session, string Date, string UID, string Injury, string Remark, string Treatment)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "Error";
            try
            {
                bool res = false;
                if (otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PHYSIOPLAYERINJURY WHERE CAMPID={0} AND SESSIONID={1} AND USERID={2} AND UID='{3}' AND DATE='{4}'", Camp, Session, UserId, UID, Date)) == "0")
                {
                    string q = string.Format("INSERT INTO PHYSIOPLAYERINJURY (CampId, SessionId, Userid, UID, Injury, Remark, Treatment, Date) VALUES({0},{1},{2},'{3}','{4}','{5}','{6}','{7}')", Camp, Session, UserId, UID, Injury.Replace("'", "''"), Remark.Replace("'", "''"), Treatment.Replace("'", "''"), Date);
                    q = q.Replace("'null'", "NULL");
                    q = q.Replace("''", "NULL");
                    res = otms.ExecuteQuery(q);

                }
                else
                {
                    string q = string.Format("UPDATE PHYSIOPLAYERINJURY SET INJURY='{4}',REMARK='{5}',TREATMENT='{6}' WHERE CAMPID={0} AND SESSIONID={1} AND USERID={2} AND UID='{3}' AND DATE='{7}'", Camp, Session, UserId, UID, Injury.Replace("'", "''"), Remark.Replace("'", "''"), Treatment.Replace("'", "''"), Date);
                    q = q.Replace("'null'", "NULL");
                    q = q.Replace("''", "NULL");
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
        public JsonResult ZoneMaster()
        {

            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT * FROM DivisionMaster");
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult FormSubmitPhysio(string Camp, string Session, string Date, string Timing, string Age, string Zone, string Activity, string Acadamic, string Remark, string Status, string Regimen,string SubjectiveAssessment,string ObjectiveAssessment,string Analysis,string Plan,string ActivityRestrictedTo, string ActivityJson = null)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleId = userlogin.GetUserRoleID().ToString();
            string Result = "Error";
            try
            {
                if (RoleId == "10")
                {
                    var deleteRes = otms.ExecuteQuery(string.Format("DELETE FROM SCPlayerActivity WHERE CAMPID={0} AND SESSIONID={1} AND USERID={2} AND DATE='{3}'", Camp, Session, UserId, Date));
                    if (!string.IsNullOrWhiteSpace(ActivityJson) && deleteRes && Activity != "None")
                    {
                        var myObjectDT = JsonConvert.DeserializeObject<dynamic>(ActivityJson);
                        var JSON = myObjectDT;
                        foreach (var item in myObjectDT)
                        {
                            string Value = item.value.ToString();
                            if (!string.IsNullOrWhiteSpace(Value))
                            {
                                string query = string.Format("INSERT INTO SCPlayerActivity (CampId, SessionId, Userid, UID, ACTIVITY, Date) VALUES ({0},{1},{2},'{3}','{4}','{5}')", Camp, Session, UserId, item.uid, item.value, Date);
                                var Response = otms.ExecuteQuery(query);
                                if (!Response)
                                {
                                    return Json(Result = "Error", JsonRequestBehavior.AllowGet);
                                }
                                else
                                {
                                    Result = "Success";
                                }
                            }

                        }
                    }

                }
                bool res = false;
                if (Activity == "None" && RoleId == "11")
                {
                    var del = otms.ExecuteQuery(string.Format("DELETE FROM PHYSIOPLAYERINJURY WHERE CAMPID={0} AND SESSIONID={1} AND USERID={2} AND DATE='{3}'", Camp, Session, UserId, Date));
                }
                if (otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PhysioDailyOutput WHERE CAMPID={0} AND SESSIONID={1} AND SUBMITTEDBY={2} AND DATE='{3}'", Camp, Session, UserId, Date)) == "0")
                {
                    string q = string.Format("INSERT INTO PhysioDailyOutput (SubmittedBy, CampId, SessionId, Date, Timing, AgeCategory, Zone, Activity, AcademicWork, Remarks, Status,Regimen,Role,SubjectiveAssessment,ObjectiveAssessment,Analysis,[Plan],ActivityRestrictedTo) VALUES({0},{1},{2},'{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}',{12},'{13}','{14}','{15}','{16}','{17}')", UserId, Camp, Session, Date, Timing, Age, Zone, Activity, Acadamic.Replace("'", "|"), Remark.Replace("'", "|"), Status, Regimen, RoleId, SubjectiveAssessment.Replace("'", "|"), ObjectiveAssessment.Replace("'", "|"), Analysis.Replace("'", "|"), Plan.Replace("'", "|"), ActivityRestrictedTo.Replace("'", "|"));
                    q = q.Replace("'undefined'", "NULL");
                    q = q.Replace("''", "NULL");
                    q = q.Replace("|", "''");
                    res = otms.ExecuteQuery(q);

                }
                else
                {
                    string q = string.Format("UPDATE PhysioDailyOutput SET Timing='{0}',AgeCategory='{1}',Zone='{2}',Activity='{3}',AcademicWork='{4}',Remarks='{5}',Status={6},Regimen='{11}',Role={12},SubjectiveAssessment = '{13}',ObjectiveAssessment = '{14}',Analysis = '{15}',[Plan] = '{16}',ActivityRestrictedTo = '{13}' WHERE CAMPID={7} AND SESSIONID={8} AND SubmittedBy={9} AND DATE='{10}'", Timing, Age, Zone, Activity, Acadamic.Replace("'", "|"), Remark.Replace("'", "|"), Status, Camp, Session, UserId, Date, Regimen, RoleId, SubjectiveAssessment.Replace("'", "|"), ObjectiveAssessment.Replace("'", "|"), Analysis.Replace("'", "|"), Plan.Replace("'", "|"), ActivityRestrictedTo.Replace("'", "|"));
                    q = q.Replace("'undefined'", "NULL");
                    q = q.Replace("''", "NULL");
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
        public JsonResult GetSCActivityPlayers(string Camp, string Session, string Date)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT PIP.*,PP.PlayerName FROM SCPlayerActivity PIP JOIN PlayerProfile PP ON PP.UID=PIP.UID WHERE PIP.CAMPID={0} AND PIP.SESSIONID={1} AND PIP.DATE='{2}' AND USERID={3}", Camp, Session, Date, UserId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getDropdownParams(string Formid, string Column, string session, string camp, string UID, string TestCol)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataSet dt = new DataSet();
            try
            {
                string Query = string.Format("SELECT * FROM TESTFORMCHECKBOX WHERE FORMID={0} AND COLUMNWITHGROUP='{1}'", Formid, Column);
                var dt1 = otms.GetDataTable(Query);
                var dt2 = otms.GetDataTable(string.Format("SELECT * FROM TESTTRIALENTRIES where campid={0} and sessionid={1} and UID='{2}' and Userid={3} and Formid={4} and TestCol='{5}'", camp, session, UID, UserId, Formid, TestCol));
                dt.Tables.Add(dt1);
                dt.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult SaveTestModal(string Camp, string Session, string UID, string FormId, string TestCol, string SelectedValue, string Comments, string Trial1, string Trial2, string Trial3, string Trial4, string Trial5, string Trial6, string Trial7, string Trial8, string Trial9, string Trial10, string Trial11, string Trial12, string Trial13, string Trial14, string Trial15, bool postBack = false)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Role = userlogin.GetUserRoleID().ToString();
            string Result = "Error";
            try
            {
                bool res = false;
                if (otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM TESTTRIALENTRIES WHERE CAMPID={0} AND SESSIONID={1} AND USERID={2} AND UID='{3}' AND TESTCOL='{4}' AND USERID={5} and Formid={6}", Camp, Session, UserId, UID, TestCol, UserId, FormId)) == "0")
                {
                    string q = string.Format("INSERT INTO TESTTRIALENTRIES (UserId, Role, CampId, SessionId, UID, FormId, TestCol, Trail1, Trail2, Trail3, Trail4, Trail5, Trail6, Trail7, Trail8, Trail9, Trail10, Trail11, Trail12, Trail13, Trail14, Trail15, SelectedValue, Comments) VALUES({0},{1},{2},{3},'{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}','{12}','{13}','{14}','{15}','{16}','{17}','{18}','{19}','{20}','{21}','{22}','{23}')", UserId, Role, Camp, Session, UID, FormId, TestCol, Trial1, Trial2, Trial3, Trial4, Trial5, Trial6, Trial7, Trial8, Trial9, Trial10, Trial11, Trial12, Trial13, Trial14, Trial15, SelectedValue, Comments.Replace("'", "|"));
                    q = q.Replace("'null'", "NULL").Replace("'undefined'", "NULL").Replace("''", "NULL").Replace("'NaN'", "NULL");
                    q = q.Replace("|", "''");
                    res = otms.ExecuteQuery(q);

                }
                else
                {
                    string q = string.Format("UPDATE TESTTRIALENTRIES SET TRAIL1='{6}',TRAIL2='{7}',TRAIL3='{8}',TRAIL4='{9}',TRAIL5='{10}',TRAIL6='{11}',TRAIL7='{12}',TRAIL8='{13}',TRAIL9='{14}',TRAIL10='{15}',TRAIL11='{16}',TRAIL12='{17}',TRAIL13='{18}',TRAIL14='{19}',TRAIL15='{20}',SelectedValue='{21}',Comments='{22}' WHERE CAMPID={0} AND SESSIONID={1} AND USERID={2} AND UID='{3}' AND TESTCOL='{4}' AND USERID={5} and Formid={23}", Camp, Session, UserId, UID, TestCol, UserId, Trial1, Trial2, Trial3, Trial4, Trial5, Trial6, Trial7, Trial8, Trial9, Trial10, Trial11, Trial12, Trial13, Trial14, Trial15, SelectedValue, Comments.Replace("'", "|"), FormId);
                    q = q.Replace("'null'", "NULL").Replace("'undefined'", "NULL").Replace("''", "NULL").Replace("'NaN'", "NULL");
                    q = q.Replace("|", "''");
                    res = otms.ExecuteQuery(q);
                }
                if (FormId == "9" && (TestCol == "Test_Desc_V6" || TestCol == "Test_Desc_V7") && !postBack)
                {
                    string v = TestCol == "Test_Desc_V6" ? "Test_Desc_V7" : "Test_Desc_V6";
                    SaveTestModal(Camp, Session, UID, FormId, v, SelectedValue, Comments, Trial1, Trial2, Trial3, Trial4, Trial5, Trial6, Trial7, Trial8, Trial9, Trial10, Trial11, Trial12, Trial13, Trial14, Trial15, postBack: true);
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
        public JsonResult getDropdowns(string Formid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT * FROM TESTFORMCHECKBOX WHERE FORMID={0} AND (DISABLE IS NULL OR DISABLE =0)", Formid);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetTooltipData(string campid, string sessionid, string UID, string TestCol, string Formid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Data = "";
            try
            {
                string Query = string.Format("SELECT selectedvalue FROM TestTrialEntries WHERE FORMID={0} and UID='{1}' and Userid={2} and campid={3} and sessionid={4} and Testcol='{5}'", Formid, UID, UserId, campid, sessionid, TestCol);
                Data = otms.GetSingleValue(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Data, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getInjured(int seasonID = 3)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var Data = new DataSet();
            try
            {
                string Query1 = string.Format("EXEC [SP_PhysioReport] @REPORTID=4,@USERID={0},@SeasonID={1}", UserId, seasonID);
                var dt1 = otms.GetDataTable(Query1);
                string Query2 = string.Format("EXEC [SP_PhysioReport] @REPORTID=5,@USERID={0},@SeasonID={1}", UserId, seasonID);
                var dt2 = otms.GetDataTable(Query2);
                Data.Tables.Add(dt1);
                Data.Tables.Add(dt2);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Data.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getPrficiency(string ksca)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Data = "";
            try
            {
                string Query = string.Format("SELECT DBO.GETPROFICIENCYBYUID('{0}') AS VALUE", ksca);
                Data = otms.GetSingleValue(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Data, JsonRequestBehavior.AllowGet);
        }
        public JsonResult generateTestReport(string camp, string session, string UserId)
        {
            DataSet dataSet = new DataSet();
            try
            {
                string q = string.Empty;
                string dbCols = string.Empty;
                string id = "9,10,11,12";
                string[] Testid = id.Split(',');
                foreach (string item in Testid)
                {
                    DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM TBL_TESTENTRY WHERE FORMID={0}", item));
                    if (dt.Rows.Count > 0)
                    {
                        dbCols = dt.Rows[0]["DbColumns"].ToString();
                        bool isOrder = (bool)dt.Rows[0]["IsOrder"];
                        if (string.IsNullOrWhiteSpace(dbCols) && !isOrder)
                        {
                            string isGrp = dt.Rows[0]["IsGroup"].ToString();
                            if (isGrp == "False")
                            {
                                string Params = dt.Rows[0]["Parameters"].ToString();
                                if (!string.IsNullOrWhiteSpace(Params))
                                {
                                    string[] split = Params.Split(',');
                                    dbCols = GetNumberOfParams(split.Length + 1);
                                }
                            }
                            else if (isGrp == "True")
                            {
                                string Group = dt.Rows[0]["GroupName"].ToString().Replace("|", ",");
                                if (!string.IsNullOrWhiteSpace(Group))
                                {
                                    string[] split = Group.Split(',');
                                    dbCols = GetNumberOfParams(split.Length + 1);
                                }
                            }
                        }
                        q = string.Format("EXEC SP_GetReportSC @InputString='{4}',@Formids ={0},@session={1},@campid={2},@Userid={3}", item, session, camp, UserId, dbCols);
                    }
                    DataTable ds = otms.GetDataTable(q);
                    dataSet.Tables.Add(ds);
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dataSet.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getUsersTest(string formid, string campid, string session)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT  tv.Userid,case WHEN tu.FULLNAME is null then tu.USERNAME else tu.FULLNAME end as Name FROM Test_Desc_Values TV JOIN TBL_USER TU on TU.USERID=TV.Userid WHERE CampId='{1}' AND Session='{2}' AND FormID='{0}' GROUP by tv.Userid,tu.USERNAME,tu.FULLNAME", formid, campid, session);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getUsersTestWithParams(string formid, string campid, string session)
        {
            try
            {
                DataTable ParamTable = new DataTable();
                ParamTable.Columns.Add("Param");
                ParamTable.Columns.Add("Order");
                ParamTable.Columns.Add("Group");
                string Query = string.Format("SELECT  tv.Userid,case WHEN tu.FULLNAME is null then tu.USERNAME else tu.FULLNAME end as Name FROM Test_Desc_Values TV JOIN TBL_USER TU on TU.USERID=TV.Userid WHERE CampId='{1}' AND Session='{2}' AND FormID='{0}' GROUP by tv.Userid,tu.USERNAME,tu.FULLNAME", formid, campid, session);
                DataTable dt = otms.GetDataTable(Query);
                DataTable dt2 = otms.GetDataTable(string.Format("SELECT * FROM TESTFORMCHECKBOX WHERE FORMID={0} AND DISABLE=1", formid));
                DataTable Test = otms.GetDataTable(string.Format("SELECT * FROM TBL_TESTENTRY WHERE FORMID={0}", formid));
                string param = Test.Rows[0]["Parameters"].ToString();
                string Groups = Test.Rows[0]["GroupName"].ToString();
                bool isGroup = bool.Parse(Test.Rows[0]["IsGroup"].ToString());
                string Order = getTestColumns(formid);
                //foreach(DataRow row in dt2.Rows)
                //{
                //    string columnName = row["ColumnName"].ToString();
                //    param = param.Replace("," + columnName, "").Replace(columnName + ",", "").Replace(columnName, "");
                //}
                List<string> ParamList = new List<string>();
                List<string> GroupList = new List<string>();
                if (isGroup)
                {
                    string[] Params = param.Split(',');
                    string[] GroupArr = Groups.Split(',');
                    for (int i = 0; i < GroupArr.Length && i < Params.Length; i++)
                    {
                        if (!string.IsNullOrWhiteSpace(GroupArr[i]))
                        {
                            if (GroupArr[i].Contains("|"))
                            {
                                string[] SubGroup = GroupArr[i].Split('|');
                                for (int j = 0; j < SubGroup.Length; j++)
                                {
                                    ParamList.Add(Params[i]);
                                    GroupList.Add(SubGroup[j]);
                                }
                            }
                            else
                            {
                                ParamList.Add(Params[i]);
                                GroupList.Add(GroupArr[i]);
                            }

                        }
                        else
                        {
                            ParamList.Add(Params[i]);
                            GroupList.Add(GroupArr[i]);
                        }
                    }

                }
                else
                {
                    string[] Params = param.Split(',');
                    foreach (string s in Params)
                    {
                        ParamList.Add(s);
                    }
                }
                string[] ParamArr = ParamList.ToArray();
                string[] GroupArray = GroupList.ToArray();
                string[] OrderArr = Order.Split(',');
                if (ParamArr.Length == OrderArr.Length)
                {
                    for (int i = 0; i < ParamArr.Length && i < OrderArr.Length; i++)
                    {
                        DataRow newRow = ParamTable.NewRow();
                        newRow["Param"] = ParamArr[i];
                        newRow["Order"] = OrderArr[i];
                        if (GroupArray.Length > 0 && isGroup)
                        {
                            newRow["Group"] = GroupArray[i];
                        }
                        else
                        {
                            newRow["Group"] = string.Empty;
                        }
                        ParamTable.Rows.Add(newRow);
                    }
                }
                return Json(new { data = dt.ToJson(), Params = ParamTable.ToJson(), }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { data = "", Params = "" }, JsonRequestBehavior.AllowGet);
            }
        }
        public JsonResult getReportSettings(string formid, string camp, string session)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("SELECT * FROM ReportSettings WHERE FORMID={0} AND CAMP={1} AND SESSION={2}", formid, camp, session);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public string getTestColumns(string id)
        {
            string dbCols = string.Empty;
            DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM TBL_TESTENTRY WHERE FORMID={0}", id));
            if (dt.Rows.Count > 0)
            {
                dbCols = dt.Rows[0]["DbColumns"].ToString();
                bool isOrder = (bool)dt.Rows[0]["IsOrder"];
                if (string.IsNullOrWhiteSpace(dbCols) && !isOrder)
                {
                    string isGrp = dt.Rows[0]["IsGroup"].ToString();
                    if (isGrp == "False")
                    {
                        string Params = dt.Rows[0]["Parameters"].ToString();
                        if (!string.IsNullOrWhiteSpace(Params))
                        {
                            string[] split = Params.Split(',');
                            dbCols = GetNumberOfParams(split.Length + 1);
                        }
                    }
                    else if (isGrp == "True")
                    {
                        string Group = dt.Rows[0]["GroupName"].ToString().Replace("|", ",");
                        if (!string.IsNullOrWhiteSpace(Group))
                        {
                            string[] split = Group.Split(',');
                            dbCols = GetNumberOfParams(split.Length + 1);
                        }
                    }

                }
            }
            return dbCols;
        }
        public JsonResult saveReportSettings(string camp, string session, string form, string json)
        {
            string Result = "Success";
            try
            {
                bool delete = otms.ExecuteQuery(string.Format("DELETE FROM REPORTSETTINGS WHERE CAMP='{0}' AND SESSION='{1}' AND FORMID={2}", camp, session, form));
                if (!delete)
                {
                    return Json("Error");
                }
                dynamic jsonRes = JsonConvert.DeserializeObject(json);
                foreach (dynamic obj in jsonRes)
                {
                    string user = obj.id;
                    string col = obj.column;
                    string order = obj.Order;
                    string group = obj.Group;
                    var res = otms.ExecuteQuery(string.Format("INSERT INTO REPORTSETTINGS(CAMP,SESSION,FORMID,USERID,TNAME,TCOLUMN,GROUPNAME) VALUES ('{0}','{1}','{2}','{3}','{4}','{5}','{6}')", camp, session, form, user, col, order, group).Replace("''", "NULL"));
                    if (!res)
                    {
                        return Json("Error");
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result);
        }
        public ActionResult GetReportTableNew(int formid, int campid, string session)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleID = userlogin.GetUserRoleID().ToString();
            var ds = new DataTable();
            var primary = new DataSet();
            try
            {

                string q;
                //if (RoleID == "2")
                //{
                //    q = string.Format("EXEC SP_MedicStaffReport @REPORTID=5,@Formids ={0},@session={1},@campid={2}", formid, session, campid);
                //    ds = otms.GetDataTable(q);
                //    return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
                //}
                //else
                //{
                string dbCols = string.Empty;
                DataTable dt = otms.GetDataTable(string.Format("SELECT * FROM TBL_TESTENTRY WHERE FORMID={0}", formid));
                if (dt.Rows.Count > 0)
                {
                    dbCols = dt.Rows[0]["DbColumns"].ToString();
                    bool isOrder = (bool)dt.Rows[0]["IsOrder"];
                    if (string.IsNullOrWhiteSpace(dbCols) && !isOrder)
                    {
                        string isGrp = dt.Rows[0]["IsGroup"].ToString();
                        if (isGrp == "False")
                        {
                            string Params = dt.Rows[0]["Parameters"].ToString();
                            if (!string.IsNullOrWhiteSpace(Params))
                            {
                                string[] split = Params.Split(',');
                                dbCols = GetNumberOfParams(split.Length + 1);
                            }
                        }
                        else if (isGrp == "True")
                        {
                            string Group = dt.Rows[0]["GroupName"].ToString().Replace("|", ",");
                            if (!string.IsNullOrWhiteSpace(Group))
                            {
                                string[] split = Group.Split(',');
                                dbCols = GetNumberOfParams(split.Length + 1);
                            }
                        }

                    }
                }
                q = string.Format("EXEC SP_GetReportSC @InputString='{4}',@Formids ={0},@session={1},@campid={2},@Userid={3}", formid, session, campid, UserId, dbCols);
                ds = otms.GetDataTable(q);
                string[] dbcolArr = dbCols.Split(',');
                string headerQ = string.Empty;
                foreach (string d in dbcolArr)
                {
                    headerQ += "Test_Desc_" + d;
                }
                DataTable Header = otms.GetDataTable(string.Format("SELECT {1},Autoid, Assigned_to, FormID, FormName, ShowStatus, KSCA_ID, CampId, SessionId from Test_desc_name where  Formid={0}", formid, headerQ));
                DataTable Users = otms.GetDataTable(string.Format("SELECT  tv.Userid FROM Test_Desc_Values TV JOIN TBL_USER TU on TU.USERID=TV.Userid WHERE CampId='{1}' AND Session='{2}' AND FormID='{0}' GROUP by tv.Userid", formid, campid, session));
                string leftJoin = string.Empty;
                string column = "";
                string columnVals = "";
                foreach (DataRow row in Users.Rows)
                {
                    string id = row["Userid"].ToString();
                    leftJoin += string.Format(" LEFT JOIN Test_Desc_Values TDV{0} ON TDV{0}.Userid = {0} AND TDV{0}.FormID = {1} AND TDV{0}.Session = {2} AND TDV{0}.CampId = {3} AND TDV{0}.KSCA_ID = SP.Player_UID ", id, formid, session, campid);

                }
                foreach (string i in dbcolArr)
                {
                    DataTable columns = otms.GetDataTable(string.Format("SELECT * from ReportSettings where Camp={0} and Session={1} and Formid={2} and TColumn='{3}'", campid, session, formid, i));
                    if (columns.Rows.Count > 0)
                    {
                        string colno = columns.Rows[0]["TColumn"].ToString();
                        string user = columns.Rows[0]["Userid"].ToString();
                        columnVals += string.Format("TDV{0}.Test_Desc_V{1} as Test_Desc_{1},", user, colno);
                        column += string.Format("TDV{0}.Test_Desc_V{1},", user, colno);
                    }
                }
                columnVals = columnVals.TrimEnd(',');
                column = column.TrimEnd(',');
                string cond = string.Format(" WHERE SP.SessionID ={0} AND COALESCE({1}) IS NOT NULL", session, column);
                StringBuilder query = new StringBuilder();
                query.Append(string.Format("SELECT SP.Player_UID AS KSCA_ID,SP.Player_Name AS Test_Desc_1,{0} FROM Session_Participants SP {1} {2}", columnVals, leftJoin, cond));
                DataTable data = otms.GetDataTable(query.ToString());
                //DataTable valueTables = new DataTable();
                //foreach (DataRow row in Users.Rows)
                //{
                //    string id = row["Userid"].ToString();
                //    DataTable data = new DataTable();
                //    data = otms.GetDataTable(string.Format("EXEC SP_GetReportSCValues @InputString='{4}',@Formids ={0},@session={1},@campid={2},@Userid={3}", formid, session, campid, id, dbCols));
                //    valueTables = MergeDataTables(valueTables, data);
                //}
                primary.Tables.Add(ds);
                primary.Tables.Add(data);
                return Json(primary.ToJson(), JsonRequestBehavior.AllowGet);
                //}
                // return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        static DataTable MergeDataTables(params DataTable[] tables)
        {
            DataTable mergedTable = new DataTable();

            // Add columns from each source DataTable to the merged DataTable
            foreach (DataTable table in tables)
            {
                foreach (DataColumn column in table.Columns)
                {
                    if (!mergedTable.Columns.Contains(column.ColumnName))
                    {
                        mergedTable.Columns.Add(column.ColumnName, column.DataType);
                    }
                }
            }

            // Iterate through rows of each source DataTable and add them to the merged DataTable
            foreach (DataTable table in tables)
            {
                foreach (DataRow row in table.Rows)
                {
                    DataRow newRow = mergedTable.NewRow();
                    foreach (DataColumn column in table.Columns)
                    {
                        newRow[column.ColumnName] = row[column.ColumnName];
                    }
                    mergedTable.Rows.Add(newRow);
                }
            }

            return mergedTable;
        }
        public JsonResult uploadRehab(string Playerid, string comments, HttpPostedFileBase[] file)
        {
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                string Result = "Error Uploading File";
                string RehabID = "";
                string extension = "";
                if (file != null)
                {
                    List<string> fileList = new List<string>();
                    for (int i = 0; i < file.Length; i++)
                    {
                        var allowedExtensions = new[] { ".pdf", ".xls", ".xlsx",".txt",".png" };
                        var fileName = Path.GetFileName(file[i].FileName);
                        var ext = Path.GetExtension(file[i].FileName);
                        if (allowedExtensions.Contains(ext))
                        {
                            extension = ext;
                            string name = Path.GetFileNameWithoutExtension(fileName);
                            name = RemoveSpecialCharacters(name);
                            var time = DateTime.Now.ToString("HHmmssffffff");
                            string myfile = name + "-" + time + i + ext;
                            string path = Path.Combine(Server.MapPath("~/Uploads/Rehab"), myfile);
                            file[i].SaveAs(path);
                            fileList.Add(myfile);
                        }
                        else
                        {
                            Result = "Extension Error! The Allowed Extensions are pdf,xls,xlsx";
                            return Json(Result);
                        }

                    }
                    String[] filearray = fileList.ToArray();
                    StringBuilder builder = new StringBuilder();
                    foreach (string value in filearray)
                    {
                        builder.Append(value);
                        builder.Append(',');
                    }
                    String img1url = builder.ToString();
                    img1url = img1url.TrimEnd(',');
                    DateTime currentDateTime = DateTime.Now;
                    string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                    string PlayerUID = otms.GetSingleValue(string.Format("SELECT UID FROM TBL_USER WHERE USERID='{0}'", Playerid));
                    string res = otms.GetSingleValue(string.Format("INSERT INTO REHABUPLOAD(UploadedBy,UploadedDate,Description,UID,Files,PlayerID,EXTENSION) OUTPUT INSERTED.ID VALUES ('{0}','{1}','{2}','{3}','{4}','{5}','{6}')", UserId, formattedDateTime, comments.Replace("'", "|"), PlayerUID, img1url,Playerid, extension).Replace("''","NULL").Replace("'undefined'", "NULL").Replace("|","''"));
                    if (!string.IsNullOrWhiteSpace(res))
                    {
                        Result = "Success";
                        RehabID = res;
                    }
                   
                }
                return Json(new { Result = Result, RehabID = RehabID });
            }
            catch(Exception ex)
            {
                return Json(new { Result = "Error", RehabID ="" });
            }
        }
        public static string RemoveSpecialCharacters(string str)
        {
            StringBuilder sb = new StringBuilder();
            foreach (char c in str)
            {
                if ((c >= '0' && c <= '9') || (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || c == '.' || c == '_')
                {
                    sb.Append(c);
                }
            }
            return sb.ToString();
        }
        public JsonResult getRehabData()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("select RU.UID,RU.PlayerID,PP.PlayerName,RU.Files,Ru.Description,Ru.ID,ru.UploadedBy,convert(varchar,ru.UploadedDate,0) as Date from RehabUpload RU JOIN PlayerProfile PP ON PP.UID=RU.UID where ru.UploadedBy={0} order by ru.UploadedDate desc", UserId);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getCampsByPlayer(string UID)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT CP.CampId,CM.Camp_Name FROM Camp_Participants CP JOIN Camp_Master CM ON CM.CampId=CP.CampId WHERE Player_UID='{0}' and CM.SupportStaff LIKE '%'+CONVERT(VARCHAR,{1})+'%'", UID, UserId));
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
               dt = otms.GetDataTable(string.Format("SELECT SP.SessionID, SM.Session_Name FROM Session_Participants SP JOIN Session_Master SM ON SP.SessionID = SM.SessionId WHERE SP.Player_UID = '{0}' AND SM.Camp_ID = {1} and SM.Assign_User LIKE '%'+CONVERT(VARCHAR,{2})+'%' GROUP BY SP.SessionID, SM.Session_Name ORDER BY SP.SessionID;", UID, campid, UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getTestVideoUpload()
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("select FormId,Formname,Parameters,GroupName,IsGroup from Tbl_TestEntry WHERE Gender IS NOT NULL ORDER BY TestOrder ASC"));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public void GetB2AuthTokenJSON()
        {
            JObject jsonObject1;
            var BackBlazeB2 = new BackBlazeB2();
            try
            {
                string applicationKeyId = "00042dceeca9cbf000000001b";
                string applicationKey = "K000NXH9wn/j/GaWHre++RbkHwdJZ48";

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
        }
        public JsonResult videoupload(System.Web.HttpPostedFile files, string camp, string session, string Test, string UID, string Param, string Group)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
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
                    string vidName = camp + "_" + session + "_" + formattedDateTime + f_info.Extension;
                    string VideoName = "KSCA_Test_Videos/"+ vidName;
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
                    string insertedTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                    query = string.Format("Insert into TestVideoUploads (CampId,SessionID,Test,VideoName,UID,Parameter,GroupName,InsertedTime,Userid) Values ({0},{1},{2},'{3}','{4}','{5}','{6}','{7}','{8}')",camp,session,Test, vidName,UID,Param,Group, insertedTime, UserId);
                    query = query.Replace("''", "NULL").Replace("'undefined'", "NULL");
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
        public JsonResult getTestVideos()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("select TU.*,TE.Formname,CM.Camp_Name,SM.Session_Name,PP.PlayerName from TestVideoUploads TU JOIN Tbl_TestEntry TE ON TE.FormId=TU.Test JOIN Camp_Master CM ON CM.CampId=TU.CAMPID JOIN Session_Master SM ON SM.SessionId=TU.SESSIONID JOIN PlayerProfile pp on PP.UID=TU.UID WHERE TU.USERID={0} ORDER BY TU.InsertedTime DESC",UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getDietPlan(string uid,string plan)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT *,convert(varchar,time,8) as timenew FROM PlayerDietPlan WHERE USERID={0} AND UID='{1}' and Plans='{2}' order by time Asc", UserId,uid,plan));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult PlayerDietInsert(string json, string uid,string plan)
        {
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                dynamic Arr = JsonConvert.DeserializeObject(json);
                var del = otms.ExecuteQuery(string.Format("DELETE FROM PlayerDietPlan WHERE UID='{0}' AND USERID={1} and Plans='{2}'", uid, UserId,plan));
                if (!del)
                {
                    return Json("Error", JsonRequestBehavior.AllowGet);
                }
                foreach (var item in Arr)
                {
                    if (!string.IsNullOrWhiteSpace(item["time"].ToString()))
                    {
                        string q = string.Format("INSERT INTO PlayerDietPlan (UID, Userid, time, meal, foodItems, calories, proteins, carbs, fats, notes,Plans) VALUES ('{0}','{1}','{2}','{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}')", uid, UserId, item["time"], item["meal"], item["foodItems"], item["calories"], item["proteins"], item["carbs"], item["fats"], item["notes"], plan);
                        var res = otms.ExecuteQuery(q.Replace("''","NULL").Replace("|","''"));
                        if (!res)
                        {
                            return Json("Error", JsonRequestBehavior.AllowGet);
                        }
                    }
                }
                return Json("Success", JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
        public JsonResult getPlans(string uid)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT Plans from PlayerDietPlan where UID='{0}' and Userid='{1}' GROUP by plans", uid, UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult fetchInjuredPlayers(string search = null)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("select TOP 100 fv.KSCA_ID as id,pp.PlayerName as text from Form_desc_Values fv JOIN PlayerProfile pp on pp.UID = fv.KSCA_ID  where fv.FormID=21 and fv.Form_Desc_V301 like '%YES%' and fv.KSCA_ID is NOT NULL AND (pp.PlayerName LIKE '%{0}%' OR fv.KSCA_ID LIKE '%{0}%') GROUP by KSCA_ID,pp.PlayerName", search).Replace("undefined", ""));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult getInjuryProneReport(string uid)
        {
            //Userlogin userlogin = new Userlogin();
            //string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_GetPlayerInjury_Report @UID='{0}'", uid));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetNutritionSummary(string fromDate,string toDate)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_NutritionReportByWeek @USERID='{0}',@FROMDATE='{1}',@TODATE='{2}'", UserId,fromDate,toDate).Replace("''", "NULL"));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetNutritionToday()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_NutritionReportToday @USERID='{0}'", UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetDailyNutritionStatus(string date)
        {

            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_GetUserMealStatus @USERID ={0},@Date='{1}'", UserId, date);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetNutritionPlayerMonths(string ID)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_NUTRITIONREPORTBYPLAYER @REPORTID=4,@USERID={0}", ID);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetNutritionPlayerSummary(string ID,string month,string year)
        {
            DataSet ds = new DataSet();
            try
            {
                for(int i = 1; i <= 3; i++)
                {
                    string Query = string.Format("exec SP_NutritionReportByPlayer @reportid={3},@userid='{0}',@Month='{1}',@Year='{2}'", ID, month, year, i);
                    DataTable dt = otms.GetDataTable(Query);
                    ds.Tables.Add(dt);
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult searchUsers(string search = null)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT TOP 100 concat(dbo.fn_GetUserName(USERID),' (',UID,')') as text,USERID as id from TBL_USER where( USERNAME LIKE '%{0}%' OR UID like '%{0}%' or FULLNAME LIKE '%{0}%') AND ROLE=4 AND INTERNALCLIENT=0 ORDER BY TEXT ASC", search).Replace("undefined", ""));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), "application/json", Encoding.UTF8, JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetRehabTimeline(string id)
        {
            DataTable dt = new DataTable();
            try
            {
                string Query = string.Format("EXEC SP_GetRehabTimeline @ID={0}", id);
                dt = otms.GetDataTable(Query);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        [HttpPost]
        public JsonResult SubmitRehabComment(string ID, string comment, string sender, string receiver)
        {
            string Result = "Failed";
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Receiver = receiver;
            try
            {
                if(Receiver == UserId) {
                    Receiver = sender;
                }
                DateTime InsertedDate = DateTime.Now;
                string formattedDateTime = InsertedDate.ToString("yyyy-MM-dd HH:mm:ss");
                string insertquery = string.Format("INSERT INTO RehabResponseTracker(RehabID,Description,SenderID,ReceiverID,TimeStamp) VALUES('{0}','{1}','{2}','{3}','{4}')",ID, comment.Replace("'","''"), UserId, Receiver, formattedDateTime);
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

            return Json(new { Result = Result, receiver = Receiver }, JsonRequestBehavior.AllowGet);
        }


        public JsonResult GetMensWellnessSummary(string fromDate, string toDate)
        {
            var ds = new DataSet();
            int maxWeek = 0;
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                DataTable dt = otms.GetDataTable(string.Format("EXEC SP_WellnessCheckMen @REPORTID=3,@USERID={0}", UserId));
                DataTable dtDaily = otms.GetDataTable(string.Format("EXEC SP_WellnessCheckMen @REPORTID=10,@USERID={0}", UserId));
                string Query = string.Format("EXEC SP_WellnessCheckMen @REPORTID=8 ,@USERID={0},@FromDate='{1}',@Todate='{2}'", UserId, fromDate, toDate);
                Query = Query.Replace("''", "NULL");
                DataTable dt2 = otms.GetDataTable(Query);
                //DataTable NewDt = new DataTable();
                //NewDt.Columns.Add("UID");
                //NewDt.Columns.Add("PlayerName");
                //NewDt.Columns.Add("Userid");
                ////NewDt.Columns.Add("StrengthTotal");
                ////NewDt.Columns.Add("ConditioningTotal");
                ////NewDt.Columns.Add("BattingTotal");
                ////NewDt.Columns.Add("BowlingTotal");
                ////NewDt.Columns.Add("FieldingTotal");
                //NewDt.Columns.Add("WeekTotal");
                //int minWeek = int.MaxValue;

                //DataView view = new DataView(dt2);
                //DataTable distinctValues = view.ToTable(true, "UID", "PlayerName", "Userid");
                //for (int i = 0; i < distinctValues.Rows.Count; i++)
                //{
                //    NewDt.Rows.Add();
                //    NewDt.Rows[i]["UID"] = distinctValues.Rows[i]["UID"];
                //    NewDt.Rows[i]["PlayerName"] = distinctValues.Rows[i]["PlayerName"];
                //    NewDt.Rows[i]["Userid"] = distinctValues.Rows[i]["Userid"];
                //}
                //foreach (DataRow dr in dt2.Rows)
                //{
                //    int Rn = int.Parse(dr["Rn"].ToString());
                //    //int Rn = dr.Field<int>("Rn");
                //    minWeek = Math.Min(minWeek, Rn);
                //    maxWeek = Math.Max(maxWeek, Rn);
                //}
                //for (int i = 0; i < maxWeek; i++)
                //{
                //    int val = i + 1;
                //    //NewDt.Columns.Add("Strength Week " + val);
                //    //NewDt.Columns.Add("Conditioning Week " + val);
                //    //NewDt.Columns.Add("Batting Week " + val);
                //    //NewDt.Columns.Add("Bowling Week " + val);
                //    //NewDt.Columns.Add("Fielding Week " + val);
                //    NewDt.Columns.Add("Week " + val + " Total");
                //}


                //for (int i = 0; i < dt2.Rows.Count; i++)
                //{

                //    for (int j = 0; j < dt2.Rows.Count; j++)
                //    {
                //        if (dt2.Rows[i]["UID"].ToString() == dt2.Rows[j]["UID"].ToString())
                //        {
                //            foreach (DataRow it in NewDt.Rows)
                //            {
                //                if (it["UID"].ToString() == dt2.Rows[j]["UID"].ToString())
                //                {
                //                    //it["Strength Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["StrengthWeek"];
                //                    //it["Conditioning Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["RunningWeek"];
                //                    //it["Batting Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["BattingWeek"];
                //                    //it["Bowling Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["BowlingWeek"];
                //                    //it["Fielding Week " + dt2.Rows[j]["Rn"]] = dt2.Rows[j]["FieldingthWeek"];
                //                    it["Week " + dt2.Rows[j]["Rn"] + " Total"] = dt2.Rows[j]["WeekLoad"];
                //                }
                //            }
                //        }
                //    }
                //}
                ds.Tables.Add(dt);
                ds.Tables.Add(dt2);
                ds.Tables.Add(dtDaily);
            }

            catch (Exception ex)
            {
                throw ex;
            }
            return Json(new { Table = ds.ToJson(), MaxWeek = maxWeek }, JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetWellnessSummaryPlayerMen(string UserId)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_WellnessCheckMen @REPORTID =12,@USERID ={0}", UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getCustomPlayerSummary(string id,string from,string to)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC [SP_WellnessCheck] @REPORTID=14 ,@userid={0},@FROMDATE='{1}',@TODATE='{2}'", id,from, to));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetAgeCategory(string id, string from, string to)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT [ID],[Name] FROM [OTMS].[dbo].[MasterTable]"));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
	[HttpPost]
        public JsonResult CloseInjury(int AutoID)
        {
            try
            {
                var r = otms.ExecuteQuery(string.Format("UPDATE Form_desc_Values SET FORM_DESC_V301 = 'YES' WHERE AutoId={0} and FORMID=21", AutoID));
                return Json(r);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        public JsonResult GetDashboardDatas()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                var dt = new DataSet();
                dt = otms.GetDataSet("EXEC [SP_MasterMedicCouncil] @REPORTID=1,@USERID=" + UserId);
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            
        }
        public JsonResult GetCampParticipants()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_getCampParticipantsByUser @UserID = '{0}';", UserId));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCampsByUID(string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC SP_getCampByUID @UserID = '{0}', @PlayerUID = '{1}'; ", UserId,UID));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
    }
}