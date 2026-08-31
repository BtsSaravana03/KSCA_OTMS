using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.EndPoints
{
    [RoutePrefix("app/api/form")]
    public class AppFormdataController : Controller
    {
        private readonly FormService _fs;
        private readonly MasterDAL tms;
        public AppFormdataController()
        {
            tms = new MasterDAL("OTMSApp");
            _fs = new FormService(tms);
        }
        [Route("data")]
        [HttpGet]
        [OutputCache(VaryByParam = "id",Duration = 60)]
        public JsonResult GetForm(int id = 0)
        {
            IList<FormList> List = _fs.GetForms(id);
            return Json(List,JsonRequestBehavior.AllowGet);
        }
        [Route("getformentry")]
        [HttpGet]
        public JsonResult GetFormValues(int id)
        {
            try
            {
                DataTable dt = tms.GetDataTable(string.Format("SELECT * FROM FORM_DESC_VALUES WHERE AUTOID={0}", id));
                return Json(new { status = true, data = dt.ToJson() },JsonRequestBehavior.AllowGet);
            }
            catch(Exception ex)
            {
                return Json(new { status = false, error = ex.Message }, JsonRequestBehavior.AllowGet);
            }
            
        }
        [Route("checkformentries")]
        [HttpGet]
        public JsonResult CheckFormEntries(string uid, int formid, string UserId, string matchid = null,string compid = null)
        {
            try
            {
                matchid = matchid == "null" ? null : matchid;
                compid = compid == "null" ? null : compid;
                DataTable dt = new DataTable();
                if(string.IsNullOrWhiteSpace(compid) && !string.IsNullOrWhiteSpace(matchid))
                {
                    compid = tms.GetSingleValue(string.Format("SELECT DBO.GetCompIdFromMatchId({0})", matchid));
                }
                if (string.IsNullOrWhiteSpace(compid))
                {
                    return Json(new { status = false ,competition = false , error = "Competition id not found" }, JsonRequestBehavior.AllowGet);
                }
                bool IsSingleEntry = Convert.ToBoolean(Convert.ToInt32(tms.GetSingleValue(string.Format($"SELECT CASE WHEN GetSingleEntry = 1 THEN 1 ELSE 0 END FROM Competition WHERE CompId = '{compid}'"))));
                if (IsSingleEntry)
                {
                    //Get Single Form per Competition
                    dt = tms.GetDataTable(string.Format("SELECT Top 1 * FROM FORM_DESC_VALUES WHERE KSCA_ID='{0}' and Createdby={1} and Compid={2}  and FormId={3}", uid, UserId, compid, formid));
                }
                else
                {
                    dt = tms.GetDataTable(string.Format("SELECT * FROM FORM_DESC_VALUES WHERE KSCA_ID='{0}' and Createdby={1} and MatchID={2} and FormId={3}", uid, UserId, matchid, formid));
                }
              
                return Json(new { status = true, data = dt.ToJson() }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, error = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
        [Route("submitform")]
        [HttpPost]
        public JsonResult OnFormSubmit(string formname, string data, string dataval, int formid, string formcategory, string status, string uid, string userId, string matchid=null,string compid=null)
        {
            try
            {
                data = data.Remove(data.Length - 1);
                dataval = dataval.Remove(dataval.Length - 1);
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string DbQuery = string.Format("Insert into Form_desc_Values(FormName,createdby,FormId," + data + ",Category,Showstatus,Ksca_id,MATCHID,SUBMITTEDTIME,compid) VALUES('{0}',{1},{2},{3},'{4}',{5},'{6}','{7}','{8}','{9}')", formname, userId, formid, dataval, formcategory, status, uid, matchid, formattedDateTime,compid);
                DbQuery = DbQuery.Replace("'null'", "null");
                bool response = tms.ExecuteQuery(DbQuery);
                return Json(new { status = response, message = "" });
            }
            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message });
            }
           
        }
        [Route("updateform")]
        [HttpPost]
        public ActionResult OnFormUpdate(string dataval, int formid, string autoid, string status)
        {
            try
            {
                dataval = dataval.Remove(dataval.Length - 1);
                string DbQuery = string.Format("UPDATE Form_desc_Values SET " + dataval + ",Showstatus={2} where Formid={0} and autoid={1}", formid, autoid, status);
                bool response = tms.ExecuteQuery(DbQuery);
                return Json(new { status = response, message = "" });
            }
            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message });
            }
        }
        [Route("getFormAndvalue/{id}")]
        [HttpGet]
        public JsonResult GetFormAndvalue(int id)
        {
            try
            {
                DataSet ds = tms.GetDataSet(string.Format("EXEC SP_GetFormAndValue @AUTOID={0}", id));
                return Json(new { status = true, form = ds.Tables[0].ToJson(),formData = ds.Tables[1].ToJson() }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, error = ex.Message });
            }

        }
        [Route("getformsforrole")]
        [HttpGet]
        public JsonResult GetFormsForRole(int RoleID)
        {
            try
            {
                DataTable dt = tms.GetDataTable(string.Format("select AUTOID as FormID,NAME as FormName, Category from TBL_FORMS where ASSIGN_TO= '{0}'", RoleID));
                return Json(new { status = true, data = dt.ToJson() }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, error = ex.Message });
            }

        }
        [Route("getevaluations")]
        [HttpGet]
        public JsonResult GetFormEvaluations(string userid)
        {
            try
            {
                string q = $"EXEC [SP_GetFormReports_superselector] {userid}";
                DataTable dt = tms.GetDataTable(q);
                return Json(new { status = true, data = dt.ToJson() }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, error = ex.Message });
            }

        }
    }
}