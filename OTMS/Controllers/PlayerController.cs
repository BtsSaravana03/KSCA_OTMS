using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Net.Http;
using System.Net;
using System.Web;
using System.Web.Mvc;
using System.Web.Helpers;
using System.Text;
using System.IO;
using OTMS.Interface;

namespace OTMS.Controllers
{

    public class PlayerController : Controller
    {
        MasterDAL otms = new MasterDAL("OTMS");
        MasterDAL FSA = new MasterDAL("FSA");
        // GET: Player
        public ActionResult PlayerIndex()
        {
            return View();
        }
        public ActionResult Info()
        {
            return View();
        }

        public ActionResult Dashboard()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult WorkLoadMonitoring(string view, string userid)
        {
            if (string.IsNullOrWhiteSpace(view) || view.ToLower() != "mobile")
            {
                Userlogin userlogin = new Userlogin();
                string RoleID = userlogin.GetUserRoleID().ToString();
                string UserId = userlogin.GetUserID().ToString();
                return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
            }
            else if (!string.IsNullOrWhiteSpace(view) && view.ToLower() == "mobile" && !string.IsNullOrWhiteSpace(userid))
            {
                return View();
            }
            else
            {
                return RedirectToAction("Index", "Login");
            }

        }
        public ActionResult PlayerDetails()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult PlayerVideoAnalysis()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult PlayerInterface()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult PlayerTestReport()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult CoachAnalysis()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult SuggestedDrills()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public new ActionResult Profile()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();

        }
        public ActionResult DietPlanner()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult Rehab()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "4") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public JsonResult getPlaylistVids()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM PLAYLIST_VIDEOS_UPLOADED ");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult ShareVideo(string videoname, string vidpath, int autoid)
        {
            string Result = "";
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                var exist = string.Format("SELECT COUNT(*) FROM SHARED_VIDEOS WHERE Videoid=" + autoid);
                var isexist = otms.GetSingleValue(exist);
                var insertquery = "";
                if (Convert.ToInt32(isexist) == 0)
                {
                    insertquery = string.Format("Insert into SHARED_VIDEOS(VIDEOID,VIDEONAME,USERID,VIDEOPATH) VALUES({0},'{1}',{2},'{3}')", autoid, videoname, UserId, vidpath);
                    var res = otms.ExecuteQuery(insertquery);
                    Result = "Success";
                }
                else
                {
                    Result = "EXIST";
                }

                //var res = otms.ExecuteQuery(insertquery);
                //if (res)
                //    Result = "Success";
                //else
                //    Result = "Error";
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult PostWorkLoad(string Uid, string date, string Soreness, string Fatigue, string Motivation, string UrineColor, string Menstrual,
            string SleepHours, string AchesPains, string AchesPainsScale, string StrengthSession, string StrengthSessionDuration, string RunningSession,
            string RunningSessionDuration, string BattingSession, string BattingSessionBalls, string BattingSessionDuration, string BowlingSession, 
            string BowlingSessionBallsMatch, string BowlingSessionBallsPractice, string BowlingSessionDuration, string FieldingSession, string FieldingSessionBalls, 
            string FieldingSessionDuration, string sts, string Gender, string ThrowsCollected, string BallsFielded, string Restday, string Recovery, string PlayerUserid = null)
        {

            string UserId = string.Empty;
            if (!string.IsNullOrWhiteSpace(PlayerUserid))
            {
                UserId = PlayerUserid;
            }
            else
            {
                Userlogin userlogin = new Userlogin();
                UserId = userlogin.GetUserID().ToString();
            }

            string Result = "Error";
            try
            {
                float Batting = 0, Bowling = 0, Fielding = 0, Strength = 0, Running = 0, DailyLoad = 0, EwmaAcute = 0, EwmaChronic = 0, Acwr = 0;
                if (sts == "1")
                {
                    float PreviousAcute = 0, PreviousChronic = 0;
                    float Batsession = float.TryParse(BattingSession, out float Br) ? Br : 0, BatDuration = (float.TryParse(BattingSessionDuration, out float Bd) ? Bd : 0);
                    float BowlSession = float.TryParse(BowlingSession, out float Bor) ? Bor : 0, BowlDuration = (float.TryParse(BowlingSessionDuration, out float Bod) ? Bod : 0);
                    float FieldSession = float.TryParse(FieldingSession, out float Fr) ? Fr : 0, FieldDuration = (float.TryParse(FieldingSessionDuration, out float Fd) ? Fd : 0);
                    float StSession = float.TryParse(StrengthSession, out float Sr) ? Fr : 0, StDuration = (float.TryParse(StrengthSessionDuration, out float Sd) ? Sd : 0);
                    float RunSession = float.TryParse(RunningSession, out float Rr) ? Rr : 0, RunDuration = (float.TryParse(RunningSessionDuration, out float Rd) ? Rd : 0);
                    Batting = Batsession * BatDuration;
                    Bowling = BowlSession * BowlDuration;
                    Fielding = FieldSession * FieldDuration;
                    Strength = StSession * StDuration;
                    Running = RunSession * RunDuration;
                    //DailyLoad Calc
                    DailyLoad = Batting + Bowling + Fielding + Running + Strength;
                    if ((otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PlayerWorkLoad where uid='{0}' and SaveStatus=1", Uid))) == "0")
                    {
                        PreviousAcute = DailyLoad;
                        PreviousChronic = DailyLoad;
                        EwmaAcute = PreviousAcute;
                        EwmaChronic = PreviousChronic;
                        float r = EwmaAcute / EwmaChronic;
                        Acwr = float.IsInfinity(r) || float.IsNaN(r) ? 0 : r;
                    }
                    else
                    {
                        DataTable table = otms.GetDataTable(string.Format("SELECT TOP 1 *  from PlayerWorkLoad where uid='{0}' and SaveStatus=1 ORDER by Date desc", Uid));
                        PreviousAcute = float.TryParse(table.Rows[0]["EWMA_Acute"].ToString(), out float a) ? a : 0;
                        PreviousChronic = float.TryParse(table.Rows[0]["EWMA_Chronic"].ToString(), out float b) ? b : 0;
                        EwmaAcute = (float)((DailyLoad * 0.25) + (0.75 * PreviousAcute));
                        EwmaChronic = (float)((DailyLoad * 0.06) + (0.93 * PreviousChronic));
                        float r = EwmaAcute / EwmaChronic;
                        Acwr = float.IsInfinity(r) || float.IsNaN(r) ? 0 : r;
                    }
                }
                string count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PLAYERWORKLOAD WHERE USERID={0} AND DATE='{1}' AND SAVESTATUS=1", UserId, date));
                if (count == "1")
                {
                    return Json("Error", JsonRequestBehavior.AllowGet);
                }
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string query = "";
                string isAvailable = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PLAYERWORKLOAD WHERE USERID={0} AND DATE='{1}'", UserId, date));
                if (isAvailable == "1")
                {
                    query = string.Format("UPDATE PLAYERWORKLOAD SET SAVESTATUS={0},SORENESS='{1}',FATIGUE='{2}',MOTIVATION='{3}',URINECOLOR='{4}',MENSTRUALDATA='{5}',SLEEPHOURS='{6}',ACHE='{7}',ACHEDESC='{8}',STRENGTHRPE='{9}',STRENGTHTRAINING='{10}'" +
                        ",RUNNINGRPE='{11}',RUNNINGTRAINING='{12}',BATTINGRPE='{13}',BattingBallsPlayed='{14}',BattingTraining='{15}',BowlingRPE='{16}',BowlingMatchBalls='{17}',BowlingPracticeBalls='{18}',BowlingTraining='{19}',FieldingRPE='{20}',FieldingCatches='{21}'" +
                        ",FieldingTraining='{22}',FieldingThrows='{25}',BallsFielded='{26}',RestDay='{27}',DailyLoad='{28}',EWMA_Acute='{29}',EWMA_Chronic='{30}',ACWR='{31}',Recovery='{32}' WHERE DATE='{23}' AND USERID={24}", sts, Soreness.Replace("'", "''"), Fatigue.Replace("'", "''"),
                        Motivation.Replace("'", "''"), UrineColor, Menstrual.Replace("'", "''"), SleepHours, AchesPains.Replace("'", "''"), AchesPainsScale, StrengthSession, StrengthSessionDuration, RunningSession, RunningSessionDuration, BattingSession, BattingSessionBalls,
                        BattingSessionDuration, BowlingSession, BowlingSessionBallsMatch, BowlingSessionBallsPractice, BowlingSessionDuration, FieldingSession, FieldingSessionBalls, FieldingSessionDuration, date, UserId, ThrowsCollected, BallsFielded, Restday, DailyLoad, EwmaAcute, EwmaChronic, Acwr,Recovery);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("'null'", "NULL");
                }
                else
                {
                    query = string.Format("INSERT INTO PLAYERWORKLOAD(Userid,UID,DATE,SubmittedTime,SaveStatus,Soreness,Fatigue,Motivation,UrineColor,MenstrualData,SleepHours,Ache,AcheDesc,StrengthRPE,StrengthTraining,RunningRPE,RunningTraining,BattingRPE," +
                        "BattingBallsPlayed,BattingTraining,BowlingRPE,BowlingMatchBalls,BowlingPracticeBalls,BowlingTraining,FieldingRPE,FieldingCatches,FieldingTraining,Gender,FieldingThrows,BallsFielded,Restday,Dailyload,EWMA_Acute,EWMA_Chronic,ACWR,Recovery) " +
                        "VALUES({0},'{1}','{2}','{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}','{12}','{13}','{14}','{15}','{16}','{17}','{18}','{19}','{20}','{21}','{22}','{23}','{24}','{25}','{26}',{27},'{28}','{29}','{30}','{31}','{32}','{33}','{34}','{35}')",
                        UserId, Uid, date, formattedDateTime, sts, Soreness.Replace("'", "''"), Fatigue.Replace("'", "''"), Motivation.Replace("'", "''"), UrineColor, Menstrual.Replace("'", "''"), SleepHours, AchesPains.Replace("'", "''"), AchesPainsScale,
                        StrengthSession, StrengthSessionDuration, RunningSession, RunningSessionDuration, BattingSession, BattingSessionBalls, BattingSessionDuration, BowlingSession, BowlingSessionBallsMatch, BowlingSessionBallsPractice, BowlingSessionDuration,
                        FieldingSession, FieldingSessionBalls, FieldingSessionDuration, Gender, ThrowsCollected, BallsFielded, Restday, DailyLoad, EwmaAcute, EwmaChronic, Acwr,Recovery);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("'null'", "NULL");
                }

                var res = otms.ExecuteQuery(query);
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

        public JsonResult PostWorkLoadMen(string Uid, string date, string SessionDuration, string SessionDetails, string UrineColor, string SleepHours, string StrengthSession, 
            string BattingSessionBalls, string BowlingSessionBallsMatch, string Recovery, string InjuryorNiggles, string InjuryNigglesReason,
            string Pregameweight, string Postgameweight, string sts, string Gender, string Restday,string Matchday, string PlayerUserid = null)
        {

            string UserId = string.Empty;
            if (!string.IsNullOrWhiteSpace(PlayerUserid))
            {
                UserId = PlayerUserid;
            }
            else
            {
                Userlogin userlogin = new Userlogin();
                UserId = userlogin.GetUserID().ToString();
            }

            string Result = "Error";
            try
            {
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string query = "";
                string isAvailable = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PlayerWorkLoadMen WHERE USERID={0} AND DATE='{1}'", UserId, date));
                if (isAvailable == "1")
                {
                    query = string.Format("UPDATE [PlayerWorkLoadMen] SET [Uid] = '{1}', [Gender] = {2}, [SubmittedTime] = '{4}', [SaveStatus] = {5}, [SessionDetails] = '{6}', [SessionDuration] = {7}, [RPEScale] = {8}, [UrineColor] = '{9}', [SleepHours] = {10}, [BowlingMatchBalls] = {11}, [BattingBallsPlayed] = {12}, " +
                            "[Recovery] = '{13}', [InjuryorNiggles] = '{14}', [InjuryReason] = '{15}', [PregameWeight] = {16}, [PostGameWeight] = {17}, [RestDay] = '{18}',[Matchday] = '{19}' WHERE [UserId] = {0} and [Date] = '{3}'",
                            UserId, Uid, Gender, date, formattedDateTime, sts, SessionDetails, SessionDuration, StrengthSession, UrineColor, SleepHours,
                            BowlingSessionBallsMatch, BattingSessionBalls, Recovery, InjuryorNiggles, InjuryNigglesReason, Pregameweight, Postgameweight, Restday,Matchday);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("undefined", "NULL");
                    query = query.Replace("'null'", "NULL");

                }
                else
                {
                    query = string.Format("INSERT INTO [PlayerWorkLoadMen] ([UserId], [Uid], [Gender], [Date], [SubmittedTime], [SaveStatus], [SessionDetails], [SessionDuration], [RPEScale], [UrineColor], " +
                        "[SleepHours], [BowlingMatchBalls], [BattingBallsPlayed], [Recovery], [InjuryorNiggles], [InjuryReason], [PregameWeight], [PostGameWeight], [RestDay],[Matchday]) VALUES " +
                        "({0}, '{1}', {2}, '{3}', '{4}', {5}, '{6}', {7}, {8}, '{9}', {10}, {11}, {12}, '{13}', '{14}', '{15}', {16}, {17}, '{18}','{19}')",
                        UserId, Uid, Gender, date, formattedDateTime, sts, SessionDetails, SessionDuration, StrengthSession, UrineColor, SleepHours,
                        BowlingSessionBallsMatch, BattingSessionBalls, Recovery, InjuryorNiggles, InjuryNigglesReason, Pregameweight, Postgameweight, Restday, Matchday);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("undefined", "NULL");
                    query = query.Replace("'null'", "NULL");

                }

                var res = otms.ExecuteQuery(query);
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
        public JsonResult GetGender(string id)
        {
            var ds = new DataTable();
            try
            {
                ds = otms.GetDataTable(string.Format("SELECT * FROM TBL_USER WHERE USERID={0}", id));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetStatus(string date, string playerUserId = null)
        {
            string UserId = string.Empty;
            if (!string.IsNullOrWhiteSpace(playerUserId))
            {
                UserId = playerUserId;
            }
            else
            {
                Userlogin userlogin = new Userlogin();
                UserId = userlogin.GetUserID().ToString();
            }
            var ds = new DataTable();
            try
            {
                ds = otms.GetDataTable(string.Format("SELECT * FROM PLAYERWORKLOAD WHERE USERID={0} and DATE='{1}'", UserId, date));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetStatusMen(string date, string playerUserId = null)
        {
            string UserId = string.Empty;
            if (!string.IsNullOrWhiteSpace(playerUserId))
            {
                UserId = playerUserId;
            }
            else
            {
                Userlogin userlogin = new Userlogin();
                UserId = userlogin.GetUserID().ToString();
            }
            var ds = new DataTable();
            try
            {
                ds = otms.GetDataTable(string.Format("SELECT * FROM PLAYERWORKLOADMEN WHERE USERID={0} and DATE='{1}'", UserId, date));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetCalendarEvents(string gender)
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            var dt = new DataTable();
            try
            {
                //dt = otms.GetDataTable(string.Format("SELECT SessionId,'event' as type,convert(varchar,sessiondate,23) as date ,Session_Name,Assign_User as UserId,Assign_Role as Role FROM Session_Master WHERE sessionDate is not null"));
                dt = otms.GetDataTable(string.Format("EXEC SP_GETCALENDEREVENTS_PLAYER @USERID={0},@gender={1}", userId,gender));
            }
            catch (Exception Ex)
            {
                throw Ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult getPlayerReportTable(string UID, string limit)
        {
            var ds = new DataTable();
            try
            {
                if (!string.IsNullOrWhiteSpace(limit) && limit != "All")
                {
                    ds = otms.GetDataTable(string.Format("SELECT TOP {1} tdv.FormID AS TestId,tdv.CampId,tdv.Session AS SessionId  FROM Test_Desc_Values tdv WHERE tdv.KSCA_ID = '{0}' ORDER BY tdv.Autoid desc", UID, limit));
                }
                else
                {
                    ds = otms.GetDataTable(string.Format("SELECT tdv.FormID AS TestId,tdv.CampId,tdv.Session AS SessionId  FROM Test_Desc_Values tdv WHERE tdv.KSCA_ID = '{0}' ORDER BY tdv.Autoid desc", UID));

                }

            }
            catch
            {

            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAllAnaysedVideo(string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("EXEC CoachMaster @REPORTID=2,@UID='{0}'", UID);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetCoachForSelect()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string UID = otms.GetSingleValue(string.Format("SELECT UID FROM TBL_USER WHERE USERID={0}", UserId));
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("SELECT SV.ASSIGNED AS ID,MAX(CASE WHEN TU.FULLNAME IS NULL OR TU.FULLNAME='' THEN TU.USERNAME ELSE TU.FULLNAME END) AS NAME FROM tbl_VideoUploads VU JOIN SHARED_VIDEOS SV ON SV.VIDEOID=VU.Videoid JOIN TBL_USER TU ON SV.ASSIGNED=TU.USERID WHERE SV.Status=1 AND VU.UID='{0}' GROUP BY SV.ASSIGNED", UID);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetVideoDataByCoach(string Coach)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string UID = otms.GetSingleValue(string.Format("SELECT UID FROM TBL_USER WHERE USERID={0}", UserId));
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("SELECT VU.*,SV.ASSIGNED FROM tbl_VideoUploads VU JOIN SHARED_VIDEOS SV ON SV.VIDEOID=VU.Videoid WHERE SV.Status=1 AND VU.UID='{0}' AND SV.ASSIGNED={1}", UID, Coach);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetAnnotations(string Coach, string VideoId)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("SELECT * from ScreenshotsInsert where Videoid={0} and Userid={1}", VideoId, Coach);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getPlayerVideoComments(string id)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            DataTable dt = new DataTable();
            try
            {
                string q = string.Format("select CC.Comments,CONVERT(VARCHAR,cc.TIMESTAMP,0) as Date,CASE WHEN TU.FULLNAME IS NULL THEN TU.USERNAME ELSE TU.FULLNAME END AS FullName from COACH_VIDEO_COMMENTS CC JOIN TBL_USER TU on tu.USERID=cc.USERID where CC.VIDEOID={0}", id);
                dt = otms.GetDataTable(q);
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult GetPlayerProfile(string uid, string format)
        {
            var ds = new DataSet();
            try
            {
                ds = FSA.GetDataSet("exec Sp_GetOTMS_Playerprofile_reports_backup @UID ='" + uid + "',@Format ='" + format + "'");
            }
            catch (Exception ex)
            {
                throw ex;
            }
            var result = new
            {
                profile = ds.Tables[0].ToJson(),
                batting = ds.Tables[1].ToJson(),
                bowling = ds.Tables[2].ToJson(),
                statoveraall = ds.Tables[3].ToJson(),
                statswin = ds.Tables[4].ToJson(),
                statvspacespin = ds.Tables[5].ToJson(),
                Positionwise = ds.Tables[6].ToJson(),
                BatDismissal = ds.Tables[7].ToJson(),
                RHBvsLHB = ds.Tables[8].ToJson(),
                BowlDismissal = ds.Tables[9].ToJson(),
                BatStat = ds.Tables[10].ToJson(),
                BowlStat = ds.Tables[11].ToJson(),
                testing1_ = ds.Tables[12].ToJson(),
                testing2_ = ds.Tables[13].ToJson(),
                testing3_ = ds.Tables[14].ToJson(),
            };
            return Json(result, JsonRequestBehavior.AllowGet);
        }
        public JsonResult searchPlayers(string search = null, string Age = null)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT Top 100 UID as id, CONCAT(PlayerName,' (', UID,') ', UPPER(AgeCategory)) as text FROM PlayerProfile WHERE isNull(AgeCategory,'0') like '%{1}%' AND (PlayerName LIKE '%{0}%' OR UID LIKE '%{0}%') and UID is not null", search, Age).Replace("undefined", "").Replace("''", "").Replace("'null'", ""));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }

        public JsonResult getProfileV2(string UID)
        {
            var dt = new DataSet();
            try
            {
                dt = FSA.GetDataSet(string.Format("EXEC [SP_OTMS_PLAYERPROFILE_V2] @UID='{0}',@REPORTID=1", UID));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult GetPerformanceStatsV2(string UID, string format)
        {
            var dt = new DataSet();
            try
            {
                dt = FSA.GetDataSet(string.Format("[Sp_OTMS_Playerprofile_V2]  @UID='{0}',@Format='{1}',@REPORTID=2", UID, format));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getRehabUploadV2(string UID)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT RU.Id,CONVERT(VARCHAR,RU.UploadedDate,0) AS UploadedDate,CASE WHEN TU.FULLNAME IS NULL OR TU.FULLNAME = '' THEN TU.USERNAME ELSE TU.FULLNAME END AS UploadedBy,RU.Files FROM RehabUpload RU LEFT JOIN TBL_USER TU ON TU.USERID=RU.UploadedBy where RU.UID='{0}' --and ru.UploadedBy=userid", UID));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getPhysoclogicalEvaluationV2(string UID)
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("EXEC [SP_MasterMedicCouncil] @REPORTID=4,@UID='{0}'", UID));
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getFitnessData(string UID)
        {
            DataSet dataSet = new DataSet();
            try
            {
                string q = string.Empty;
                string dbCols = string.Empty;
                string id = "9,11,12";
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
                        q = string.Format("EXEC SP_GetTestReportByUID @InputString='{2}',@Formids ={0},@UID='{1}'", item, UID, dbCols);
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
        public ActionResult getPlayerComments(string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT CC.*,TU.USERNAME, cast(day(timestamp)as varchar)+'/'+cast(Month(timestamp) as varchar)+'/'+cast(Year(Timestamp) as varchar)+' '+ convert(varchar(10), cast(timestamp as time), 0) as [Time] FROM PlayerProfileComments CC LEFT JOIN TBL_USER TU on CC.USERID=TU.USERID WHERE CC.UID = '{0}'", UID);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult PostPlayerComment(string UID, string Comments)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result = "";
            try
            {
                var insertquery2 = "";
                insertquery2 = string.Format("Insert into PlayerProfileComments (USERID,COMMENTS,UID,TIMESTAMP) VALUES({0},'{1}','{2}',GETDATE())", UserId, Comments.Replace("'", "''"), UID);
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
        public ActionResult getPlayerTimeline(string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_getOTMS_PlayerTimeLine] @UID='{0}'", UID);
                ds = FSA.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult getPlayerUploadsV2(string UID)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT RU.Id,CONVERT(VARCHAR,RU.UploadedDate,0) AS UploadedDate,CASE WHEN TU.FULLNAME IS NULL OR TU.FULLNAME = '' THEN TU.USERNAME ELSE TU.FULLNAME END AS UploadedBy,RU.Files FROM PlayerReportUpload RU LEFT JOIN TBL_USER TU ON TU.USERID=RU.UploadedBy where RU.UID='{0}'", UID);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult uploadPlayerReport(string uid, HttpPostedFileBase[] file)
        {
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                string Result = "Error Uploading File";
                if (file != null)
                {
                    List<string> fileList = new List<string>();
                    for (int i = 0; i < file.Length; i++)
                    {
                        var allowedExtensions = new[] { ".pdf", ".xls", ".xlsx" };
                        var fileName = Path.GetFileName(file[i].FileName);
                        var ext = Path.GetExtension(file[i].FileName);
                        if (allowedExtensions.Contains(ext))
                        {
                            string name = Path.GetFileNameWithoutExtension(fileName);
                            name = RemoveSpecialCharacters(name);
                            var time = DateTime.Now.ToString("HHmmssffffff");
                            string myfile = name + "-" + time + i + ext;
                            string path = Path.Combine(Server.MapPath("~/Report/MyReports"), myfile);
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
                    var res = otms.ExecuteQuery(string.Format("INSERT INTO PLAYERREPORTUPLOAD(UploadedBy,UploadedDate,UID,Files) VALUES ('{0}','{1}','{2}','{3}')", UserId, formattedDateTime, uid, img1url).Replace("''", "NULL").Replace("'undefined'", "NULL"));
                    if (res)
                    {
                        Result = "Success";
                    }
                }
                return Json(Result);
            }
            catch (Exception ex)
            {
                return Json("Error");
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
        [HttpPost]
        public JsonResult CreateRecipie(string name, string category, float nutriPer, float Cal, float Pro, float Carbs, float Fats, string Type, string FoodId = null)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string RoleId = userlogin.GetUserRoleID().ToString();
            try
            {
                string IsAdmin = "0";
                if (RoleId == "2")
                {
                    IsAdmin = "1";
                }
                string Query = "";
                if (string.IsNullOrWhiteSpace(FoodId))
                {
                    Query = string.Format("INSERT INTO FoodItemMaster (UserID, IsAdmin, MealName, Category, NutritionalValuesPer, Calories, Proteins, Carbs, Fats,Type) " + "VALUES ('{0}', '{1}', '{2}', '{3}', '{4}', '{5}', '{6}', '{7}', '{8}','{9}')", UserId, IsAdmin, name.Replace("'", "|"), category, nutriPer, Cal, Pro, Carbs, Fats, Type);
                }
                else
                {
                    Query = string.Format("UPDATE FoodItemMaster " + "SET MealName = '{0}', " + " Category = '{1}', " + " NutritionalValuesPer = {2}, " + " Calories = {3}, " + " Proteins = {4}, " + " Carbs = {5}, " + " Fats = {6}, Type='{8}' " + "WHERE ID = {7}", name.Replace("'", "|"), category, nutriPer, Cal, Pro, Carbs, Fats, FoodId, Type);
                }
                Query = Query.Replace("''", "NULL").Replace("|", "''");
                bool res = otms.ExecuteQuery(Query);
                if (res)
                {
                    return Json("Success");
                }
                return Json("Error");

            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        public ActionResult getAllFoodItems(string date)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                //string q = string.Format("SELECT FM.*,CASE WHEN DP.ID IS NOT NULL THEN 1 ELSE 0 END AS IsAdded,Dp.Serving,dp.type as Timing from FoodItemMaster FM LEFT JOIN PlayerDailyMeal DP ON DP.FOODID=FM.ID AND DP.Userid={0} AND DP.DATE='{1}' WHERE (FM.IsAdmin=1 OR FM.UserID = {0}) ORDER BY MEALNAME ASC", UserId, date);
                string q = string.Format("SELECT FM.* from FoodItemMaster FM WHERE (FM.IsAdmin=1 OR FM.UserID = {0}) ORDER BY MEALNAME ASC", UserId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        [HttpPost]
        public JsonResult AddFoodToPlan(string type, string date, int foodId, float serving)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                string[] typeItems = type.Split(',');
                foreach (string item in typeItems)
                {
                    if (otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PlayerDailyMeal WHERE FOODID='{0}' AND Date=CONVERT(DATE,'{1}') AND TYPE='{2}' and userid='{3}'", foodId, date, item, UserId)) == "1")
                    {
                        return Json("Exist in " + item);
                    }
                    string Query = string.Format("INSERT INTO PlayerDailyMeal(FoodID, Serving, UserID, Date, Type) VALUES ('{0}','{1}','{2}','{3}','{4}')", foodId, serving, UserId, date, item).Replace("''", "NULL");
                    bool res = otms.ExecuteQuery(Query);
                    if (!res)
                    {
                        return Json("Error");
                    }
                }
                return Json("Success");
            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        [HttpPost]
        public JsonResult RemoveFoodFromList(int Id)
        {

            try
            {
                string Query = string.Format("DELETE FROM PlayerDailyMeal WHERE ID='{0}'", Id);
                bool res = otms.ExecuteQuery(Query);
                if (!res)
                {
                    return Json("Error");
                }
                return Json("Success");
            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        public JsonResult getDietMeal(string date)
        {
            DataTable dt = new DataTable();
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                string q = string.Format("SELECT fm.MealName as MealName,DM.Serving as Serving,fm.Category as Category,fm.Calories as Calories,fm.Proteins as Protein,fm.Carbs as Carbs,fm.Fats as Fats,dm.Type as Type,DM.ID as ID,DM.FoodID,FM.NutritionalValuesPer from PlayerDailyMeal DM JOIN FoodItemMaster FM ON FM.ID=DM.FoodID WHERE DM.UserID={0} AND DM.Date= CONVERT(DATE,'{1}')", UserId, date);
                dt = otms.GetDataTable(q);
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        [HttpPost, ValidateInput(false)]
        public JsonResult PostMonthlyTracker(string UID, string content, string month, string year)
        {
            try
            {
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                DateTime InsertedDate = DateTime.Now;
                string formattedDateTime = InsertedDate.ToString("yyyy-MM-dd HH:mm:ss");
                string count = otms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PlayerMonthlyTracker WHERE MONTH='{0}'AND YEAR='{1}'AND UID='{2}' AND USERID='{3}'",month,year,UID, UserId));
                string Query = "";
                if (count == "0")
                {
                    Query = string.Format("INSERT INTO PlayerMonthlyTracker(MONTH, YEAR, UID,USERID,COMMENT, TimeStamp) VALUES ('{0}','{1}','{2}','{3}','{4}','{5}')", month, year, UID, UserId, content, formattedDateTime);
                }
                else if (count == "1")
                {
                    Query = string.Format("UPDATE PlayerMonthlyTracker SET COMMENT='{4}',TimeStamp='{5}' WHERE MONTH='{0}'AND YEAR='{1}'AND UID='{2}' AND USERID='{3}'", month, year, UID, UserId, content, formattedDateTime);
                }
                else
                {
                    return Json("Error");
                }
                bool res = otms.ExecuteQuery(Query);
                if (!res)
                {
                    return Json("Error");
                }
                return Json("Success");
            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        public JsonResult GetMonthlyTracker(string UID, string month, string year)
        {
            try
            {
                DataTable dt = new DataTable();
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                dt = otms.GetDataTable(string.Format("SELECT * FROM PlayerMonthlyTracker WHERE MONTH='{0}'AND YEAR='{1}'AND UID='{2}' AND USERID='{3}'", month, year, UID, UserId));
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch(Exception ex)
            {
                return Json("Error");
            }
        }
        public JsonResult getAllTrackerData(string UID)
        {
            try
            {
                DataTable dt = new DataTable();
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                dt = otms.GetDataTable(string.Format("EXEC dbo.GetPlayerMonthlyTrackerByUID @UID = '{0}';", UID));
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        public JsonResult GetRehabFiles()
        {
            try
            {
                DataTable dt = new DataTable();
                Userlogin userlogin = new Userlogin();
                string UserId = userlogin.GetUserID().ToString();
                dt = otms.GetDataTable(string.Format("SELECT *,dbo.fn_GetUserName(UploadedBy) as Uploaded,Convert(varchar,UploadedDate,0) as DateFormatted FROM OTMS.dbo.RehabUpload WHERE PlayerID='{0}' ORDER BY UPLOADEDDATE DESC", UserId));
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json("Error");
            }
        }
        public JsonResult GetStatsByUID(string uid)
        {
            try
            {
                IList<PlayerStatsResponse> PlayerStats = new List<PlayerStatsResponse>();
                string FsaPlayerID = otms.GetSingleValue($"SELECT FSA_ID FROM PLAYERPROFILE WHERE UID='{uid}'");
                DataTable dt = otms.GetDataTable($"SELECT fv.MatchID as TmsMatchID,max(m.FSA_MatchID) as FsaMatchId,COUNT(fv.FormID) AS FormCount FROM Form_desc_Values fv JOIN Matches M on M.Matchid = fv.MatchID WHERE fv.KSCA_ID = '{uid}' GROUP BY fv.MatchID");
                if (!string.IsNullOrWhiteSpace(FsaPlayerID))
                {
                    int fsaId = Convert.ToInt32(FsaPlayerID);
                    using (var client = new HttpClient())
                    {
                        var response = client.GetAsync($"https://staging.cricket-21.com/CricketAPI/api/otms/GetOTMSplayerstatFSA?playerid={FsaPlayerID}&client=KSCA").Result;
                        if (response.IsSuccessStatusCode)
                        {
                            var json = response.Content.ReadAsStringAsync().Result;
                            var player = Newtonsoft.Json.JsonConvert.DeserializeObject<PlayerStatsResponse>(json);
                            PlayerStats.Add(player);
                        }
                    }
                    if (PlayerStats.Count > 0)
                    {
                        IList<OverAllStats> PlayerOverallList = PlayerStats[0].OverAll;
                        IList<MatchStats> matches = PlayerStats[0].Matches;
                        IList<CompetitionStats> competitions = PlayerStats[0].Competition;

                        //Assign Overall forms
                        int totalForms = dt.AsEnumerable().Sum(row => row.Field<int?>("FormCount") ?? 0);
                        foreach (var player in PlayerOverallList)
                        {
                            player.Forms = totalForms;
                        }
                        //Assign Matchwise forms
                        foreach (DataRow dr in dt.Rows)
                        {
                            int matchid = Convert.ToInt32(dr["FsaMatchId"]);
                            int forms = Convert.ToInt32(dr["FormCount"]);

                            // Find the match
                            var matchToUpdate = matches.FirstOrDefault(m => m.MatchId == matchid);
                            if (matchToUpdate != null)
                            {
                                matchToUpdate.Forms = forms;
                                var competitionToUpdate = competitions.FirstOrDefault(c => c.CompID == matchToUpdate.CompID);
                                if (competitionToUpdate != null)
                                {
                                    competitionToUpdate.Forms += forms;
                                }
                            }
                        }
                        return Json(new { status = true, data = new { overall = PlayerOverallList, matchwise = matches, compwise = competitions } },JsonRequestBehavior.AllowGet);
                    }
                }
                return Json(new { status = true, data = new { overall = new List<object>(), matchwise = new List<object>(), compwise = new List<object>() } }, JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
        public JsonResult Getplayernamelike(string query)
        {
            try
            {
                DataTable dt = otms.GetDataTable("select UID as  Playerid,PlayerName from Playerprofile where PlayerName like'%" + query + "%'");
                return Json(dt.ToJson(),JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json("", JsonRequestBehavior.AllowGet);
            }

        }
        public JsonResult GetPlayerID(string uid)
        {
            try
            {
                DataTable dt = otms.GetDataTable($"select UID ,Playerid,PlayerName from Playerprofile where UID='{uid}'");
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json(new DataTable().ToJson(), JsonRequestBehavior.AllowGet);
            }

        }
    }

}