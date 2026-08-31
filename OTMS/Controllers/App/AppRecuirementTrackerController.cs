using Newtonsoft.Json;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/requirement-tracker")]
    public class AppRequirementTrackerController : Controller
    {
        private readonly MasterDAL tms = new MasterDAL("OTMSApp");
        [HttpGet]
        [Route("get/{id?}")]
        public JsonResult Get(string Id = null)
        {
            try
            {
                string Param = "";
                if (!string.IsNullOrWhiteSpace(Id))
                {
                    Param = $"WHERE RT.ID = {Id}";
                }
                DataTable dt = tms.GetDataTable($"SELECT RT.ID, RT.Title, RT.Description, RT.Status, RT.Tags, RT.CreatedBy, CONVERT(VARCHAR, RT.CreatedTime, 0) AS CreatedTime, dbo.fn_GetUserName(RT.CreatedBy) AS UserName, ISNULL(RE.EntryCount, 0) AS Suggestions FROM RequirementTracker RT LEFT JOIN ( SELECT ReqID, COUNT(ReqID) AS EntryCount FROM RequirementsEntry GROUP BY ReqID ) RE ON RE.ReqID = RT.ID {Param} ORDER BY RT.CreatedTime DESC");
                return Json(ApiResponse.Ok(dt.ToJson()), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        [Route("get-entries")]
        public JsonResult GetTrackerEntries(int UserId, int RoleID,int ReqID = 0)
        {
            try
            {
                string Param = "", Param2 = "";
                if (ReqID != 0)
                {
                    Param2 = $" and RE.ReqID={ReqID} ";
                }
                if (RoleID == 6)
                {
                    Param = $" and RE.ScoutID= {UserId} ";
                }
                DataTable dt = tms.GetDataTable($"select RE.ReqID,RE.ScoutID,Re.Notes,PP.PlayerId,PP.UID,PP.PlayerName,dbo.fn_GetUserName(RE.ScoutID) as Scout,CONVERT(varchar,re.CreatedTime,0) as CreatedTime from RequirementsEntry RE JOIN PlayerProfile PP on PP.PlayerId = RE.PlayerID where RE.ReqID is not null {Param2} {Param}");
                return Json(ApiResponse.Ok(dt.ToJson()), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message), JsonRequestBehavior.AllowGet);
            }
        }
        public class SubmitPlayerPayload
        {
            public int PlayerID { get; set; }
            public string Notes { get; set; }
        }
        [HttpPost]
        [Route("submit-suggestions")]
        public JsonResult SubmitSuggestions(int reqId, string payload,int UserId)
        {
            try
            {
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                //Deserialize as List
                List<SubmitPlayerPayload> PlayerList = JsonConvert.DeserializeObject<List<SubmitPlayerPayload>>(payload);
                bool stopExecution = false;
                foreach (SubmitPlayerPayload player in PlayerList)
                {
                    bool res = tms.ExecuteQuery($"INSERT INTO RequirementsEntry (ReqID, ScoutID, PlayerID, Notes, CreatedTime) VALUES ({reqId},{UserId},{player.PlayerID},'{player.Notes.Replace("'", "''")}','{formattedDateTime}')");
                    if (!res)
                    {
                        stopExecution = true;
                    }
                }
                if (!stopExecution)
                    return Json(ApiResponse.Ok(true));
                else
                    return Json(ApiResponse.Fail("Error Posting Suggestion"));

            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message));
            }
        }

        [HttpPost]
        [Route("delete-entry")]
        public JsonResult DeleteEntry(int playerId, int reqId,int UserId)
        {
            try
            {
                bool res = tms.ExecuteQuery($"DELETE FROM RequirementsEntry WHERE REQID={reqId} AND SCOUTID={UserId} AND PlayerID={playerId}");
                if (res)
                    return Json(ApiResponse.Ok(res));
                else
                    return Json(ApiResponse.Fail("Error on Update"));

            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message));
            }
        }
    }
}