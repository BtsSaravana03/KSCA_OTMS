using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/wellnessreport")]
    public class WellnessReportController : Controller
    {
        private readonly MasterDAL tms = new MasterDAL("OTMSApp");
        [HttpGet]
        [Route("get/{userid}/{date}")]
        public JsonResult Get(int userid, string date)
        {
            try
            {
                string gender = tms.GetSingleValue($"SELECT GENDER FROM TBL_USER WHERE Userid='{userid}'");
                if (string.IsNullOrWhiteSpace(gender))
                    return Json(ApiResponse.Fail("Gender not found"), JsonRequestBehavior.AllowGet);
                DataTable workload = new DataTable();
                if (gender == "1")
                    workload = tms.GetDataTable($"SELECT Id, UserId, Uid, Gender, convert(varchar, Date, 23) as Date,convert(varchar, SubmittedTime, 0) as SubmittedTime, SaveStatus, SessionDetails, SessionDuration, RPEScale, UrineColor, SleepHours, BowlingMatchBalls, BattingBallsPlayed, Recovery, InjuryorNiggles, InjuryReason, PregameWeight, PostGameWeight, RestDay, Matchday FROM PLAYERWORKLOADMEN WHERE Userid='{userid}' AND Date='{date}'");
                else if (gender == "2")
                    workload = tms.GetDataTable($"SELECT * FROM PLAYERWORKLOAD WHERE Userid='{userid}' AND Date='{date}'");
                return Json(ApiResponse.Ok(workload.ToJson()), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message), JsonRequestBehavior.AllowGet);
            }
        }
        [HttpPost]
        [Route("postworkload-women")]
        public JsonResult PostWorkLoad(string Uid, string date, string Soreness, string Fatigue, string Motivation, string UrineColor, string Menstrual, string SleepHours, string AchesPains, string AchesPainsScale, string StrengthSession, string StrengthSessionDuration, string RunningSession, string RunningSessionDuration, string BattingSession, string BattingSessionBalls, string BattingSessionDuration, string BowlingSession, string BowlingSessionBallsMatch, string BowlingSessionBallsPractice, string BowlingSessionDuration, string FieldingSession, string FieldingSessionBalls, string FieldingSessionDuration, string sts, string Gender, string ThrowsCollected, string BallsFielded, string Restday, string Recovery, string UserId)
        {
            try
            {
                float Batting = 0, Bowling = 0, Fielding = 0, Strength = 0, Running = 0, DailyLoad = 0, EwmaAcute = 0, EwmaChronic = 0, Acwr = 0;
                if (sts == "1")
                {
                    float PreviousAcute = 0, PreviousChronic = 0;
                    float Batsession = float.TryParse(BattingSession, out float Br) ? Br : 0;
                    float BatDuration = (float.TryParse(BattingSessionDuration, out float Bd) ? Bd : 0);
                    float BowlSession = float.TryParse(BowlingSession, out float Bor) ? Bor : 0;
                    float BowlDuration = (float.TryParse(BowlingSessionDuration, out float Bod) ? Bod : 0);
                    float FieldSession = float.TryParse(FieldingSession, out float Fr) ? Fr : 0;
                    float FieldDuration = (float.TryParse(FieldingSessionDuration, out float Fd) ? Fd : 0);
                    float StSession = float.TryParse(StrengthSession, out float Sr) ? Fr : 0;
                    float StDuration = (float.TryParse(StrengthSessionDuration, out float Sd) ? Sd : 0);
                    float RunSession = float.TryParse(RunningSession, out float Rr) ? Rr : 0;
                    float RunDuration = (float.TryParse(RunningSessionDuration, out float Rd) ? Rd : 0);
                    Batting = Batsession * BatDuration;
                    Bowling = BowlSession * BowlDuration;
                    Fielding = FieldSession * FieldDuration;
                    Strength = StSession * StDuration;
                    Running = RunSession * RunDuration;
                    //DailyLoad Calc
                    DailyLoad = Batting + Bowling + Fielding + Running + Strength;
                    if ((tms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PlayerWorkLoad where uid='{0}' and SaveStatus=1", Uid))) == "0")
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
                        DataTable table = tms.GetDataTable(string.Format("SELECT TOP 1 *  from PlayerWorkLoad where uid='{0}' and SaveStatus=1 ORDER by Date desc", Uid));
                        PreviousAcute = float.TryParse(table.Rows[0]["EWMA_Acute"].ToString(), out float a) ? a : 0;
                        PreviousChronic = float.TryParse(table.Rows[0]["EWMA_Chronic"].ToString(), out float b) ? b : 0;
                        EwmaAcute = (float)((DailyLoad * 0.25) + (0.75 * PreviousAcute));
                        EwmaChronic = (float)((DailyLoad * 0.06) + (0.93 * PreviousChronic));
                        float r = EwmaAcute / EwmaChronic;
                        Acwr = float.IsInfinity(r) || float.IsNaN(r) ? 0 : r;
                    }
                }
                string count = tms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PLAYERWORKLOAD WHERE USERID={0} AND DATE='{1}' AND SAVESTATUS=1", UserId, date));
                if (count == "1")
                {
                    return Json("Error", JsonRequestBehavior.AllowGet);
                }
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string query = "";
                string isAvailable = tms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PLAYERWORKLOAD WHERE USERID={0} AND DATE='{1}'", UserId, date));
                if (isAvailable == "1")
                {
                    query = string.Format("UPDATE PLAYERWORKLOAD SET SAVESTATUS={0},SORENESS='{1}',FATIGUE='{2}',MOTIVATION='{3}',URINECOLOR='{4}',MENSTRUALDATA='{5}',SLEEPHOURS='{6}',ACHE='{7}',ACHEDESC='{8}',STRENGTHRPE='{9}',STRENGTHTRAINING='{10}'" + ",RUNNINGRPE='{11}',RUNNINGTRAINING='{12}',BATTINGRPE='{13}',BattingBallsPlayed='{14}',BattingTraining='{15}',BowlingRPE='{16}',BowlingMatchBalls='{17}',BowlingPracticeBalls='{18}',BowlingTraining='{19}',FieldingRPE='{20}',FieldingCatches='{21}'" + ",FieldingTraining='{22}',FieldingThrows='{25}',BallsFielded='{26}',RestDay='{27}',DailyLoad='{28}',EWMA_Acute='{29}',EWMA_Chronic='{30}',ACWR='{31}',Recovery='{32}' WHERE DATE='{23}' AND USERID={24}", sts, Soreness.Replace("'", "''"), Fatigue.Replace("'", "''"), Motivation.Replace("'", "''"), UrineColor, Menstrual.Replace("'", "''"), SleepHours, AchesPains.Replace("'", "''"), AchesPainsScale, StrengthSession, StrengthSessionDuration, RunningSession, RunningSessionDuration, BattingSession, BattingSessionBalls, BattingSessionDuration, BowlingSession, BowlingSessionBallsMatch, BowlingSessionBallsPractice, BowlingSessionDuration, FieldingSession, FieldingSessionBalls, FieldingSessionDuration, date, UserId, ThrowsCollected, BallsFielded, Restday, DailyLoad, EwmaAcute, EwmaChronic, Acwr, Recovery);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("'null'", "NULL");
                }
                else
                {
                    query = string.Format("INSERT INTO PLAYERWORKLOAD(Userid,UID,DATE,SubmittedTime,SaveStatus,Soreness,Fatigue,Motivation,UrineColor,MenstrualData,SleepHours,Ache,AcheDesc,StrengthRPE,StrengthTraining,RunningRPE,RunningTraining,BattingRPE," + "BattingBallsPlayed,BattingTraining,BowlingRPE,BowlingMatchBalls,BowlingPracticeBalls,BowlingTraining,FieldingRPE,FieldingCatches,FieldingTraining,Gender,FieldingThrows,BallsFielded,Restday,Dailyload,EWMA_Acute,EWMA_Chronic,ACWR,Recovery)" + "VALUES({0},'{1}','{2}','{3}','{4}','{5}','{6}','{7}','{8}','{9}','{10}','{11}','{12}','{13}','{14}','{15}','{16}','{17}','{18}','{19}','{20}','{21}','{22}','{23}','{24}','{25}','{26}',{27},'{28}','{29}','{30}','{31}','{32}','{33}','{34}','{35}')", UserId, Uid, date, formattedDateTime, sts, Soreness.Replace("'", "''"), Fatigue.Replace("'", "''"), Motivation.Replace("'", "''"), UrineColor, Menstrual.Replace("'", "''"), SleepHours, AchesPains.Replace("'", "''"), AchesPainsScale, StrengthSession, StrengthSessionDuration, RunningSession, RunningSessionDuration, BattingSession, BattingSessionBalls, BattingSessionDuration, BowlingSession, BowlingSessionBallsMatch, BowlingSessionBallsPractice, BowlingSessionDuration, FieldingSession, FieldingSessionBalls, FieldingSessionDuration, Gender, ThrowsCollected, BallsFielded, Restday, DailyLoad, EwmaAcute, EwmaChronic, Acwr, Recovery);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("'null'", "NULL");
                }
                var res = tms.ExecuteQuery(query);
                if (res)
                    return Json(ApiResponse.Ok(true));
                else
                    return Json(ApiResponse.Fail("Error on updating"));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message));
            }
        }
        [HttpPost]
        [Route("postworkload-men")]
        public JsonResult PostWorkLoad(string Uid, string date, string SessionDuration, string SessionDetails, string UrineColor, string SleepHours, string StrengthSession, string BattingSessionBalls, string BowlingSessionBallsMatch, string Recovery, string InjuryorNiggles, string InjuryNigglesReason, string Pregameweight, string Postgameweight, string sts, string Gender, string Restday, string Matchday, string UserId)
        {
            try
            {
                DateTime currentDateTime = DateTime.Now;
                string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                string query = "";
                string isAvailable = tms.GetSingleValue(string.Format("SELECT COUNT(*) FROM PlayerWorkLoadMen WHERE USERID={0} AND DATE='{1}'", UserId, date));
                if (isAvailable == "1")
                {
                    query = string.Format("UPDATE [OTMS_KKR].[dbo].[PlayerWorkLoadMen] SET [Uid] = '{1}', [Gender] = {2}, [SubmittedTime] = '{4}', [SaveStatus] = {5}, [SessionDetails] = '{6}', [SessionDuration] = {7}, [RPEScale] = {8}, [UrineColor] = '{9}', [SleepHours] = {10}, [BowlingMatchBalls] = {11}, [BattingBallsPlayed] = {12}, " + "[Recovery] = '{13}', [InjuryorNiggles] = '{14}', [InjuryReason] = '{15}', [PregameWeight] = {16}, [PostGameWeight] = {17}, [RestDay] = '{18}',[Matchday] = '{19}' WHERE [UserId] = {0} and [Date] = '{3}'", UserId, Uid, Gender, date, formattedDateTime, sts, SessionDetails, SessionDuration, StrengthSession, UrineColor, SleepHours, BowlingSessionBallsMatch, BattingSessionBalls, Recovery, InjuryorNiggles, InjuryNigglesReason, Pregameweight, Postgameweight, Restday, Matchday);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("undefined", "NULL");
                    query = query.Replace("'null'", "NULL");

                }
                else
                {
                    query = string.Format("INSERT INTO [OTMS_KKR].[dbo].[PlayerWorkLoadMen] ([UserId], [Uid], [Gender], [Date], [SubmittedTime], [SaveStatus], [SessionDetails], [SessionDuration], [RPEScale], [UrineColor], " + "[SleepHours], [BowlingMatchBalls], [BattingBallsPlayed], [Recovery], [InjuryorNiggles], [InjuryReason], [PregameWeight], [PostGameWeight], [RestDay],[Matchday]) VALUES " + "({0}, '{1}', {2}, '{3}', '{4}', {5}, '{6}', {7}, {8}, '{9}', {10}, {11}, {12}, '{13}', '{14}', '{15}', {16}, {17}, '{18}','{19}')", UserId, Uid, Gender, date, formattedDateTime, sts, SessionDetails, SessionDuration, StrengthSession, UrineColor, SleepHours, BowlingSessionBallsMatch, BattingSessionBalls, Recovery, InjuryorNiggles, InjuryNigglesReason, Pregameweight, Postgameweight, Restday, Matchday);
                    query = query.Replace("'undefined'", "NULL");
                    query = query.Replace("undefined", "NULL");
                    query = query.Replace("'null'", "NULL");

                }

                var res = tms.ExecuteQuery(query);
                if (res)
                    return Json(ApiResponse.Ok(true));
                else
                    return Json(ApiResponse.Fail("Error on updating"));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message));
            }
        }
    }
}
