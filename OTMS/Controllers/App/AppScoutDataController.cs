using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/scout-data")]
    public class AppScoutDataController : Controller
    {
        private readonly MasterDAL tms = new MasterDAL("OTMSApp");
        [Route("getassignedmatches/{userid}")]
        [HttpGet]
        public JsonResult GetAssignedMatches(int UserId)
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT M.*,A.USERNAME as ASSIGNEDNAME,C.Name as CompetitionName,CASE WHEN CAST(M.MatchDate AS DATE) > CAST(getDate() AS DATE) THEN 'Upcoming' WHEN CAST(M.MatchDate AS DATE) < CAST(getDate() AS DATE) THEN 'Completed' WHEN CAST(M.MatchDate AS DATE) = CAST(getDate() AS DATE) THEN 'Live' ELSE 'Completed' end as MatchStatus FROM [Assign_Fixtures] M  join TBL_USER A on A.USERID = M.Aassigned_By left join Competition C on C.CompId = m.Competitionid WHERE M.Aassigned_To ={0} order by M.MatchDate desc", UserId);
                ds = tms.GetDataTable(q);
                return Json(new { status = true, data = ds.ToJson() }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
        [Route("getcompetitonforplayer")]
        [HttpGet]
        public JsonResult GetCompetitionForPlayer(string uid, string userid, string roleid)
        {
            try
            {
                string param = "";
                if (roleid != "2")
                {
                    param = string.Format("and CompId in(select CompId from ASSIGN_MASTER where (AssignedTo LIKE '{0}' OR AssignedTo LIKE '{0},%' OR AssignedTo LIKE '%,{0}' OR AssignedTo LIKE '%,{0},%'))", userid);
                }
                DataTable dt = tms.GetDataTable(string.Format("SELECT CompId AS CompID,Name as CompName FROM Competition WHERE CompId IN (SELECT Competitionid FROM CompetitionSquad WHERE PlayerId IN (SELECT PlayerId FROM PlayerProfile WHERE UID='{0}'))  {1}", uid, param));
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json(new DataTable().ToJson(), JsonRequestBehavior.AllowGet);
            }
        }
        [Route("get-dashboard-stats")]
        [HttpGet]
        public JsonResult GetDashboardStats(string userid)
        {
            try
            {
                List<ScoutWorkload> ScoutWorkList = new List<ScoutWorkload>();
                string Param = "";
                if (!string.IsNullOrWhiteSpace(userid)) Param = $"@USERID = {userid}";
                DataTable dt = tms.GetDataTable(string.Format("EXEC SP_GetScoutWorkload {0}", Param));
                foreach (DataRow dr in dt.Rows)
                {
                    ScoutWorkList.Add(new ScoutWorkload
                    {
                        UserID = Convert.ToInt32(dr["UserId"]),
                        Scout = dr["Scout"].ToString(),
                        WeeklyForms = Convert.ToInt32(dr["WeeklyForms"]),
                        CompetitionCovered = Convert.ToInt32(dr["CompetitionCovered"]),
                        ScoutedDays = Convert.ToInt32(dr["ScoutedDays"]),
                        TotalForms = Convert.ToInt32(dr["TotalForms"]),
                    });
                }
                return Json(new { status = true, data = ScoutWorkList }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
        public class ScoutWorkload
        {
            public int UserID { get; set; }
            public string Scout { get; set; }
            public int WeeklyForms { get; set; }
            public int CompetitionCovered { get; set; }
            public int ScoutedDays { get; set; }
            public int TotalForms { get; set; }
        }

    }
}
